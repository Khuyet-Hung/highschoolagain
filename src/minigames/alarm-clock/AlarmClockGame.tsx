import { useEffect, useRef } from 'react'
import type { SleepAttempt } from '../../game/worldActions'
import { addMinutes, formatGameTime } from '../../game/gameTime'
import { wakeBands, wakePosition } from '../../game/sleep'
import './alarm-clock.css'

// Place the target in the upper-right quarter of the clock face.
const handAngle = (position: number) => position * 360 - 115

interface Props {
  attempt: SleepAttempt
  disabled: boolean
  onStop: (position: number) => void
  onFinish: () => void
  onAbort: () => void
}

export function AlarmClockGame({ attempt, disabled, onStop, onFinish, onAbort }: Props) {
  const marker = useRef<HTMLSpanElement>(null)
  const stopButton = useRef<HTMLButtonElement>(null)
  const position = useRef(0)
  const elapsed = useRef(0)
  const result = attempt.result
  useEffect(() => {
    if (result || disabled) return
    stopButton.current?.focus()
    let frame = 0, last: number | undefined
    const tick = (now: number) => {
      if (!document.hidden) {
        if (last !== undefined) elapsed.current += now - last
        position.current = wakePosition(elapsed.current)
        marker.current?.style.setProperty('transform', `rotate(${handAngle(position.current)}deg)`)
        last = now
      } else last = undefined
      frame = requestAnimationFrame(tick)
    }
    const pause = () => { last = undefined }
    document.addEventListener('visibilitychange', pause)
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', pause) }
  }, [result, disabled])
  const target = wakeBands(attempt.preview.durationMinutes).find(band => band.zone === 'green')!
  return <section className="wake-game" aria-label="Mini game thức dậy">
    <p className="wake-eyebrow">ĐỒNG HỒ BÁO THỨC</p>
    <h3>Đến giờ thức dậy</h3>
    <p>Báo thức: {formatGameTime(attempt.preview.arrival)} · Ngủ dự kiến {Math.floor(attempt.preview.durationMinutes / 60)} giờ {attempt.preview.durationMinutes % 60} phút.</p>
    <p id="wake-instructions">Nhấn khi kim chỉ vào cung xanh để dậy đúng giờ. Chỉ chốt một lần.</p>
    <div className="wake-clock-panel">
      <div className="wake-clock" aria-hidden="true" style={{ background: `conic-gradient(from -115deg, #596171 0% ${target.start * 100}%, #21c468 ${target.start * 100}% ${target.end * 100}%, #596171 ${target.end * 100}% 100%)` }}>
        <span ref={marker} className="wake-marker" style={{ transform: `rotate(${handAngle(result?.position ?? position.current)}deg)` }} />
        <span className="wake-hub" />
      </div>
    </div>
    <ul className="wake-legend">
      <li><i className="wake-green" />Cung xanh: đúng giờ</li>
      <li><i className="wake-gray" />Ngoài cung xanh: trễ 15, 30 hoặc 60 phút; càng xa càng trễ.</li>
    </ul>
    {result ? <>
      <p className="wake-result" role="status">{result.delayMinutes === 0 ? 'Dậy đúng giờ!' : `Ngủ nướng thêm ${result.delayMinutes} phút.`} Thức dậy: {formatGameTime(addMinutes(attempt.preview.arrival, result.delayMinutes))}</p>
      <button disabled={disabled} onClick={onFinish}>Thức dậy</button>
    </> : <button ref={stopButton} className="wake-stop" disabled={disabled} aria-describedby="wake-instructions" onKeyDown={event => { if (event.repeat) event.preventDefault() }} onClick={() => onStop(position.current)}>Chốt kim</button>}
    <button className="wake-abort" disabled={disabled} onClick={onAbort}>Thoát · trở lại trước khi ngủ</button>
  </section>
}
