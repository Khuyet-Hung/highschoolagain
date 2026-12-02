import { useStore } from 'zustand'
import type { GameStore } from '../../game/gameStore'
import { formatGameTime } from '../../game/gameTime'

export function WorldTestPanel({ store }: { store: GameStore }) {
  const world = useStore(store, state => state.world)
  const applyResult = useStore(store, state => state.applyResult)
  const reset = useStore(store, state => state.reset)
  const destination = world.locationId === 'DEV-LOC-A' ? 'DEV-LOC-B' : 'DEV-LOC-A'
  return <section className="world-panel" aria-label="Thử trạng thái game">
    <h2>Trạng thái game · Zustand</h2>
    <p>Ngày 01/01/2000, địa điểm, điểm quan hệ và cờ bên dưới chỉ là dữ liệu thử.</p>
    <dl className="world-values">
      <div><dt>Lịch game</dt><dd data-testid="world-time">{formatGameTime(world.time)}</dd></div>
      <div><dt>Địa điểm</dt><dd data-testid="world-location">{world.locationId}</dd></div>
      <div><dt>Mã lần đến</dt><dd data-testid="world-visit">{world.visitId}</dd></div>
      <div><dt>Quan hệ thử</dt><dd data-testid="world-relationship">{world.relationships['DEV-CHAR']}</dd></div>
      <div><dt>Cờ thử</dt><dd data-testid="world-flag">{world.flags['DEV-FLAG'] ? 'Bật' : 'Tắt'}</dd></div>
    </dl>
    <div className="world-buttons">
      <button onClick={() => applyResult({ durationMinutes: 5 })}>Hoàn tất hoạt động thử · 5 phút</button>
      <button onClick={() => applyResult({ durationMinutes: 15, destinationId: destination })}>Đến {destination} · 15 phút</button>
      <button onClick={() => applyResult({ durationMinutes: 0, relationshipDeltas: { 'DEV-CHAR': 1 } })}>Quan hệ thử +1 · 0 phút</button>
      <button onClick={() => applyResult({ durationMinutes: 0, flagChanges: { 'DEV-FLAG': !world.flags['DEV-FLAG'] } })}>Đổi cờ thử · 0 phút</button>
      <button onClick={reset}>Đặt lại trạng thái thử</button>
    </div>
    <p>Chỉ các nút hoàn tất hành động mới cập nhật trạng thái. Đọc thoại, chuyển khung nhìn và thời gian ngoài đời không làm lịch game tiến lên.</p>
  </section>
}
