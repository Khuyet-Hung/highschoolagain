import type { Camera, SceneDefinition } from './sceneTypes'

export type Phase = 'typing' | 'waiting' | 'moving' | 'choosing' | 'complete'
export interface PlaybackState {
  index: number
  visible: number
  phase: Phase
  camera: Camera
}
export type PlaybackAction = { type: 'advance' | 'tick' | 'camera-finished' | 'restart' }

// Segment by grapheme so decomposed Vietnamese accents stay with their letter.
const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' })
export const characters = (text: string) => Array.from(segmenter.segment(text), part => part.segment)

function enter(scene: SceneDefinition, index: number, camera: Camera): PlaybackState {
  const step = scene.steps[index]
  if (!step) return { index, visible: 0, phase: 'complete', camera }
  if (step.kind === 'camera') return { index, visible: 0, phase: 'moving', camera: step.target }
  if (step.kind === 'choices') return { index, visible: 0, phase: 'choosing', camera }
  return { index, visible: 0, phase: step.text.length ? 'typing' : 'waiting', camera }
}

export function startScene(scene: SceneDefinition): PlaybackState {
  return enter(scene, 0, scene.initialCamera)
}

export function reducePlayback(scene: SceneDefinition, state: PlaybackState, action: PlaybackAction): PlaybackState {
  if (action.type === 'restart') return startScene(scene)
  const step = scene.steps[state.index]
  if (state.phase === 'moving') {
    return action.type === 'camera-finished' ? enter(scene, state.index + 1, state.camera) : state
  }
  if (!step || step.kind === 'camera' || step.kind === 'choices' || state.phase === 'complete') return state
  const count = characters(step.text).length
  if (action.type === 'advance') {
    return state.phase === 'typing'
      ? { ...state, visible: count, phase: 'waiting' }
      : enter(scene, state.index + 1, state.camera)
  }
  if (action.type === 'tick' && state.phase === 'typing') {
    const visible = Math.min(count, state.visible + 1)
    return { ...state, visible, phase: visible === count ? 'waiting' : 'typing' }
  }
  return state
}
