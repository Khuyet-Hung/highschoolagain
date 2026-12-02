import { useCallback } from 'react'
import { useStore } from 'zustand'
import type { GameStore } from '../../game/gameStore'
import { addMinutes, formatGameTime } from '../../game/gameTime'
import { InkScenePlayer } from '../../runtime/ink/InkScenePlayer'
import eventStory from '../fixtures/event-test.ink'
import { testScene } from '../fixtures/sceneFixture'
import { testEvents } from '../fixtures/eventsFixture'

const config = { characterMs: 35, cameraMs: 1200 }
const cameras = {}

export function EventTestPanel({ store }: { store: GameStore }) {
  const world = useStore(store, state => state.world)
  const progress = useStore(store, state => state.eventProgress)
  const activeId = progress.activeId
  const finish = useCallback(() => {
    if (!activeId || store.getState().eventProgress.activeId !== activeId) return
    store.getState().completeEvent(activeId, activeId === 'DEV-EVT-FIRST'
      ? { flagChanges: { 'DEV-FLAG': true }, relationshipDeltas: { 'DEV-CHAR': 1 } } : {})
  }, [store, activeId])
  const destination = world.locationId === 'DEV-LOC-A' ? 'DEV-LOC-B' : 'DEV-LOC-A'
  return <section className="event-panel" aria-label="Thử hệ thống sự kiện">
    <h2>Hệ thống sự kiện</h2>
    <p>Dữ liệu DEV riêng để thử cơ chế. Ngày giờ và sự kiện bên dưới không phải cấu hình truyện chính thức.</p>
    <p data-testid="event-world">{formatGameTime(world.time)} · {world.locationId} · Lần đến {world.visitId}</p>
    <p role="status" data-testid="active-event">{activeId ? `Đang chạy: ${activeId}` : 'Tự do tại địa điểm · Không có sự kiện hợp lệ'}</p>
    {activeId
      ? <InkScenePlayer key={activeId} json={eventStory} scene={testScene} cameras={cameras} config={config} onComplete={finish} />
      : <div className="event-location" style={{ backgroundImage: `url(${testScene.layers[0].src})` }} aria-label="Địa điểm thử khi không có sự kiện" />}
    <div className="world-buttons">
      <button disabled={!!activeId} onClick={() => store.getState().applyResult({ durationMinutes: 5 })}>Hoàn tất 5 phút · đến {formatGameTime(addMinutes(world.time, 5))}</button>
      <button disabled={!!activeId} onClick={() => store.getState().applyResult({ durationMinutes: 15, destinationId: destination })}>Đến {destination} · 15 phút</button>
      <button disabled={!!activeId} onClick={() => store.getState().checkEvents()}>Xét lại cùng lần đến</button>
      <button onClick={() => store.getState().reset()}>Đặt lại sự kiện thử</button>
    </div>
    <p>FIRST mở cờ và tăng quan hệ để NEXT nối tiếp. SOLO-A được hoãn sang lần đến sau. SOLO-B khóa sự kiện còn lại trong cùng lần đến.</p>
    <h3>Đã hoàn tất</h3>
    <ul data-testid="event-history">{Object.entries(progress.history).map(([id, entry]) => <li key={id}>{id} · {entry.count} lần · ngày {entry.lastDay}</li>)}</ul>
    <details><summary>Cấu hình thử</summary><div className="event-table"><table>
      <thead><tr><th>Sự kiện</th><th>Địa điểm</th><th>Ưu tiên</th><th>Lặp</th><th>Kết hợp</th></tr></thead>
      <tbody>{testEvents.map(event => <tr key={event.id}><td>{event.id}</td><td>{event.locationId}</td><td>{event.priority}</td><td>{event.repeat}</td><td>{event.combination}</td></tr>)}</tbody>
    </table></div></details>
  </section>
}
