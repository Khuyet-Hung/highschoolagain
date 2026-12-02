import { useEffect, useRef } from 'react'
import type { SleepAttempt } from '../../game/worldActions'
import { addMinutes, formatGameTime } from '../../game/gameTime'
import { wakeBands, wakePosition } from '../../game/sleep'
import './alarm-clock.css'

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
        marker.current?.style.setProperty('left', `${position.current * 100}%`)
        last = now
      } else last = undefined
      frame = requestAnimationFrame(tick)
    }
    const pause = () => { last = undefined }
    document.addEventListener('visibilitychange', pause)
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', pause) }
  }, [result, disabled])
  const bands = wakeBands(attempt.preview.durationMinutes)
  return <section className="wake-game" aria-label="Mini game thức dậy">
    <p className="wake-eyebrow">ĐỒNG HỒ BÁO THỨC</p>
    <h3>Đến giờ thức dậy</h3>
    <p>Báo thức: {formatGameTime(attempt.preview.arrival)} · Ngủ dự kiến {Math.floor(attempt.preview.durationMinutes / 60)} giờ {attempt.preview.durationMinutes % 60} phút.</p>
    <p id="wake-instructions">Nhấn khi vạch vào vùng xanh để dậy đúng giờ. Chỉ chốt một lần.</p>
    <div className="wake-track" aria-hidden="true">
      {bands.map((band, index) => <span key={index} className={`wake-band wake-${band.zone}`} style={{ left: `${band.start * 100}%`, width: `${(band.end - band.start) * 100}%` }}>{band.zone === 'green' ? '✓' : ''}</span>)}
      <span ref={marker} className="wake-marker" style={{ left: `${(result?.position ?? position.current) * 100}%` }} />
    </div>
    <ul className="wake-legend">
      <li><i className="wake-green" />Xanh: đúng giờ</li>
      <li><i className="wake-yellow" />Vàng: +15 phút</li>
      <li><i className="wake-orange" />Cam: +30 phút</li>
      <li><i className="wake-red" />Đỏ: +60 phút</li>
    </ul>
    {result ? <>
      <p className="wake-result" role="status">{result.delayMinutes === 0 ? 'Dậy đúng giờ!' : `Ngủ nướng thêm ${result.delayMinutes} phút.`} Thức dậy: {formatGameTime(addMinutes(attempt.preview.arrival, result.delayMinutes))}</p>
      <button disabled={disabled} onClick={onFinish}>Thức dậy</button>
    </> : <button ref={stopButton} className="wake-stop" disabled={disabled} aria-describedby="wake-instructions" onKeyDown={event => { if (event.repeat) event.preventDefault() }} onClick={() => onStop(position.current)}>Chốt vạch</button>}
    <button className="wake-abort" disabled={disabled} onClick={onAbort}>Thoát · trở lại trước khi ngủ</button>
  </section>
}
