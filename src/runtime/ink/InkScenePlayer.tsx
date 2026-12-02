import { useRef, useState } from 'react'
import type { Camera, PlaybackConfig, SceneDefinition } from '../scene/sceneTypes'
import { ScenePlayer } from '../scene/ScenePlayer'
import { InkSession } from './InkSession'

interface Props {
  json: Record<string, unknown>
  scene: Omit<SceneDefinition, 'steps'>
  cameras: Readonly<Record<string, Camera>>
  config: PlaybackConfig
  onComplete?: () => void
  presentation?: 'development' | 'game'
}

export function InkScenePlayer({ json, scene, cameras, config, onComplete, presentation }: Props) {
  const [session] = useState(() => {
    try {
      const runtime = new InkSession(json, scene.initialCamera, cameras)
      return { runtime, initial: runtime.readSegment(), error: '' }
    } catch (error) {
      return { runtime: null, initial: null, error: String(error) }
    }
  })
  const [revision, setRevision] = useState(0)
  const [error, setError] = useState(session.error)
  const [definition, setDefinition] = useState<SceneDefinition | null>(() => session.initial ? { ...scene, ...session.initial } : null)
  const choiceRevision = useRef(-1)
  function choose(index: number) {
    if (!session.runtime || choiceRevision.current === revision) return
    choiceRevision.current = revision
    try {
      const next = session.runtime.choose(index)
      setDefinition({ ...scene, ...next })
      setRevision(revision + 1)
    } catch (cause) { setError(String(cause)) }
  }
  if (error || !definition) return <div className="ink-error" role="alert">Không chạy được kịch bản Ink: {error}</div>
  return <ScenePlayer key={revision} scene={definition} config={config} onChoose={choose} onComplete={onComplete} presentation={presentation} />
}
