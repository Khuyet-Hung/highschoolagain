import { useEffect, useReducer, useState } from 'react'
import type { PlaybackConfig, SceneDefinition } from './sceneTypes'
import { characters, reducePlayback, startScene } from './scenePlayback'

interface Props {
  scene: SceneDefinition
  config: PlaybackConfig
  onComplete?: () => void
  onChoose?: (index: number) => void
  layoutOnly?: boolean
  presentation?: 'development' | 'game'
}

// A new scene/session must be mounted with a new key. Transient UI is never saved.
export function ScenePlayer({ scene, config, onComplete, onChoose, layoutOnly = false, presentation = 'development' }: Props) {
  const [state, dispatch] = useReducer(
    (current: ReturnType<typeof startScene>, action: Parameters<typeof reducePlayback>[2]) => reducePlayback(scene, current, action),
    scene, startScene,
  )
  const [assets, setAssets] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const characterMs = Math.max(1, config.characterMs)
  const cameraMs = Math.max(0, config.cameraMs)
  const assetKey = JSON.stringify([...new Set(scene.layers.map(layer => layer.src))].sort())

  useEffect(() => {
    let cancelled = false
    setAssets('loading')
    Promise.all((JSON.parse(assetKey) as string[]).map(src => {
      const image = new Image()
      image.src = src
      return image.decode()
    })).then(() => { if (!cancelled) setAssets('ready') })
      .catch(() => { if (!cancelled) setAssets('error') })
    return () => { cancelled = true }
  }, [assetKey, attempt])

  useEffect(() => {
    if (assets !== 'ready' || state.phase !== 'typing') return
    const timer = window.setTimeout(() => dispatch({ type: 'tick' }), characterMs)
    return () => window.clearTimeout(timer)
  }, [assets, state, characterMs])

  useEffect(() => {
    if (assets !== 'ready' || state.phase !== 'moving') return
    // Finish by the configured duration, including zero: no dependency on transitionend
    // (which may not fire for equal camera targets or zero-length transitions).
    const timer = window.setTimeout(() => dispatch({ type: 'camera-finished' }), cameraMs)
    return () => window.clearTimeout(timer)
  }, [assets, state.phase, state.index, cameraMs])

  useEffect(() => {
    if (state.phase === 'complete') onComplete?.()
  }, [state.phase, onComplete])

  const step = scene.steps[state.index]
  const dialogue = step && (step.kind === 'speech' || step.kind === 'thought') ? step : undefined
  const choices = step?.kind === 'choices' ? step.options : undefined
  const moving = state.phase === 'moving'

  return (
    <section className={`scene ${presentation === 'game' ? 'game-scene' : ''}`} aria-label={scene.label ?? 'Cảnh thử hệ thống thoại'} data-scene={scene.id} data-phase={state.phase}>
      <div className="world" aria-hidden="true" style={{
        transform: `translate(${state.camera.x}%, ${state.camera.y}%) scale(${state.camera.scale})`,
        transition: assets === 'ready' && moving ? `transform ${cameraMs}ms ease-in-out` : 'none',
      }}>
        {scene.layers.map(layer => <img key={layer.id} className="scene-layer" data-layer={layer.id} src={layer.src} alt="" draggable={false} style={layer.style} />)}
      </div>
      {assets === 'loading' && <div className="scene-message" role="status">Đang tải hình ảnh…</div>}
      {assets === 'error' && <div className="scene-message" role="alert">Không tải được hình ảnh. <button onClick={() => setAttempt(attempt + 1)}>Thử lại</button></div>}
      {assets === 'ready' && <>
        {presentation === 'development' && <div className="scene-label">{scene.label ?? 'SYS-001 · Cảnh thử kỹ thuật'}</div>}
        {!layoutOnly && <div className="dialogue" aria-busy={moving}>
          {dialogue?.kind === 'speech' && <div className="speaker">{dialogue.speaker}</div>}
          <p className="dialogue-text">{dialogue ? characters(dialogue.text).slice(0, state.visible).join('') : moving ? '' : choices ? 'Chọn một phương án để tiếp tục.' : scene.completionText ?? 'Đã kết thúc cảnh thử.'}</p>
          {choices ? <div className="choices" role="group" aria-label="Lựa chọn trong kịch bản">
            {choices.map(choice => <button key={choice.index} onClick={() => onChoose?.(choice.index)} disabled={!onChoose}>{choice.text}</button>)}
          </div> :
          <button className="advance" disabled={moving || state.phase === 'complete'} onClick={() => dispatch({ type: 'advance' })}>
            {moving ? 'Đang chuyển khung nhìn…' : state.phase === 'typing' ? 'Hiện hết câu' : state.phase === 'complete' ? 'Hoàn tất' : 'Tiếp tục'} <span aria-hidden="true">→</span>
          </button>
          }
        </div>}
      </>}
    </section>
  )
}
