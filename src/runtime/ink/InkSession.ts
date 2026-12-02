import { Story } from 'inkjs'
import type { Camera, SceneStep } from '../scene/sceneTypes'

export interface InkSegment {
  steps: SceneStep[]
  initialCamera: Camera
}

// Ink owns only the flow within this scene. No game clock or world state here.
export class InkSession {
  private story: Story
  private camera: Camera
  private awaitingChoice = false

  constructor(json: Record<string, unknown>, initialCamera: Camera, private cameras: Readonly<Record<string, Camera>>) {
    this.story = new Story(json)
    this.camera = { ...initialCamera }
    this.story.onError = message => { throw new Error(`Ink: ${message}`) }
  }

  readSegment(): InkSegment {
    if (this.awaitingChoice) throw new Error('Phải chọn nhánh trước khi đọc tiếp Ink.')
    const initialCamera = { ...this.camera }
    const steps: SceneStep[] = []
    // Bound malformed/infinite scripts so authoring mistakes cannot hang the page.
    let lines = 0
    while (this.story.canContinue) {
      if (++lines > 1000) throw new Error('Ink vượt giới hạn 1000 dòng trong một đoạn.')
      const text = (this.story.Continue() ?? '').trim()
      const tags = (this.story.currentTags ?? []).map(tag => tag.trim())
      if (!text && tags.length === 0) continue
      if (tags.length !== 1) throw new Error('Mỗi dòng Ink cần đúng một tag: thought, speaker: tên hoặc camera: mã.')
      const tag = tags[0]
      if (tag.startsWith('camera:')) {
        const name = tag.slice('camera:'.length).trim()
        const target = Object.hasOwn(this.cameras, name) ? this.cameras[name] : undefined
        if (text !== '@camera' || !target || !Number.isFinite(target.x) || !Number.isFinite(target.y) || !Number.isFinite(target.scale) || target.scale <= 0) {
          throw new Error(`Lệnh camera không hợp lệ: ${name}`)
        }
        this.camera = { ...target }
        steps.push({ kind: 'camera', target: { ...target } })
      } else if (tag === 'thought' && text) {
        steps.push({ kind: 'thought', text })
      } else if (tag.startsWith('speaker:') && tag.slice(8).trim() && text) {
        steps.push({ kind: 'speech', speaker: tag.slice(8).trim(), text })
      } else {
        throw new Error(`Nội dung hoặc tag Ink không hợp lệ: ${tag}`)
      }
    }
    const options = this.story.currentChoices.map(choice => ({ index: choice.index, text: choice.text }))
    this.awaitingChoice = options.length > 0
    if (this.awaitingChoice) steps.push({ kind: 'choices', options })
    return { initialCamera, steps }
  }

  choose(index: number): InkSegment {
    if (!this.awaitingChoice || !this.story.currentChoices.some(choice => choice.index === index)) {
      throw new Error(`Lựa chọn Ink không hợp lệ: ${index}`)
    }
    this.story.ChooseChoiceIndex(index)
    this.awaitingChoice = false
    return this.readSegment()
  }
}
