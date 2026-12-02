import { useCallback, useEffect, useRef, useState } from 'react'
import { useStore } from 'zustand'
import type { SaveSession } from '../../features/saves/SaveSession'
import type { SaveSlot, SlotKind } from '../../features/saves/SaveRepository'
import { formatGameTime } from '../../game/gameTime'
import { InkScenePlayer } from '../../runtime/ink/InkScenePlayer'
import eventStory from '../fixtures/event-test.ink'
import { testScene } from '../fixtures/sceneFixture'
import type { WorldActions } from '../../game/worldActions'
import { TravelSleepPanel } from './TravelSleepPanel'

const config = { characterMs: 35, cameraMs: 1200 }
const cameras = {}

export function SaveTestPanel({ session, actions }: { session: SaveSession; actions: WorldActions }) {
  const world = useStore(session.store, state => state.world)
  const progress = useStore(session.store, state => state.eventProgress)
  const [slots, setSlots] = useState<SaveSlot[]>([])
  const [busy, setBusy] = useState(false)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('Đang mở kho lưu…')
  const [error, setError] = useState('')
  const [importIndex, setImportIndex] = useState(1)
  const [protectedIndex, setProtectedIndex] = useState<number | null>(null)
  const operation = useRef(false)
  const retry = useRef<(() => Promise<unknown>) | null>(null)
  const run = useCallback(async (work: () => Promise<unknown>, success = 'Đã hoàn tất.') => {
    if (operation.current) return
    operation.current = true
    setBusy(true); setError(''); retry.current = work
    try {
      await work()
      const refresh = async () => {
        setSlots(await session.repository.list())
        setProtectedIndex(await session.repository.protectedSlot())
      }
      // A failed list refresh must not repeat an already-committed game action.
      retry.current = refresh
      await refresh()
      setReady(true); setMessage(success); retry.current = null
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)) }
    finally { operation.current = false; setBusy(false) }
  }, [session])
  useEffect(() => { void run(() => session.initialize(), 'Kho lưu đã sẵn sàng. Chọn ô để tải; các bản lưu được giữ khi tải lại trang.') }, [session, run])
  const activeId = progress.activeId
  const finish = useCallback(() => {
    if (!activeId || session.store.getState().eventProgress.activeId !== activeId) return
    void run(() => session.completeEvent(activeId, activeId === 'DEV-EVT-FIRST'
      ? { flagChanges: { 'DEV-FLAG': true }, relationshipDeltas: { 'DEV-CHAR': 1 } } : {}))
  }, [session, activeId, run])
  async function exportSlot(kind: SlotKind, index: number) {
    const json = await session.exportSlot(kind, index)
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url; link.download = `highschoolagain-${kind}-${index}.json`; link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const blocked = busy || !ready
  const free = !activeId && !session.minigameActive
  return <section className="save-panel" aria-label="Thử lưu và tải tiến trình">
    <h2>Lưu và tải tiến trình</h2>
    <p>Dữ liệu thử DEV riêng. Bản lưu được giữ trong trình duyệt này; bạn có thể xuất tệp để sao lưu.</p>
    <p role="status">{busy ? 'Đang xử lý…' : message}</p>
    {error && <div role="alert">{error} <button disabled={busy} onClick={() => retry.current && void run(retry.current)}>Thử lại thao tác</button></div>}
    <p data-testid="save-world">{formatGameTime(world.time)} · {world.locationId} · Quan hệ {world.relationships['DEV-CHAR']} · Cờ {world.flags['DEV-FLAG'] ? 'Bật' : 'Tắt'}</p>
    <p data-testid="save-active">{session.minigameActive ? `Đang thử minigame · bảo vệ ô tự động ${protectedIndex}` : activeId ? `Đang chạy: ${activeId}` : 'Tự do tại địa điểm'}</p>
    {ready && activeId && <fieldset className="save-scene" disabled={busy}><InkScenePlayer key={`${session.revision}:${activeId}`} json={eventStory} scene={testScene} cameras={cameras} config={config} onComplete={finish} /></fieldset>}
    <TravelSleepPanel actions={actions} world={world} disabled={blocked || !free} busy={blocked} run={run} />
    <div className="world-buttons">
      <button disabled={blocked || !free} onClick={() => void run(() => session.applyResult({ durationMinutes: 5 }))}>Hoàn tất hoạt động · 5 phút</button>
      <button disabled={blocked || !free} onClick={() => void run(() => session.applyResult({ durationMinutes: 15, destinationId: world.locationId === 'DEV-LOC-A' ? 'DEV-LOC-B' : 'DEV-LOC-A' }))}>Di chuyển thử · 15 phút</button>
      <button disabled={blocked || !free} onClick={() => void run(() => session.beginMinigame())}>Bắt đầu lượt thử minigame</button>
      <button disabled={blocked || !session.minigameActive || !!actions.sleepAttempt} onClick={() => void run(() => session.finishMinigame({ durationMinutes: 5, relationshipDeltas: { 'DEV-CHAR': 1 } }))}>Hoàn tất lượt thử · 5 phút, +1 quan hệ</button>
      <button disabled={blocked || !session.minigameActive || !!actions.sleepAttempt} onClick={() => void run(() => session.abortMinigame())}>Thoát lượt thử</button>
      <button disabled={blocked || session.minigameActive} onClick={() => void run(() => session.startNew())}>Bắt đầu lại dữ liệu thử</button>
    </div>
    <p>Lượt thử minigame chỉ kiểm tra bản lưu trước lượt, hoàn tất và thoát; chưa có trò chơi. Không lưu thủ công trong hội thoại hoặc lượt thử.</p>
    {(['manual', 'auto'] as const).map(kind => <section key={kind} aria-label={kind === 'manual' ? '10 ô lưu thủ công' : '3 ô tự động lưu'}>
      <h3>{kind === 'manual' ? '10 ô lưu thủ công' : '3 ô tự động lưu luân phiên'}</h3>
      <div className="save-slots">{Array.from({ length: kind === 'manual' ? 10 : 3 }, (_, i) => {
        const index = i + 1, slot = slots.find(slot => slot.kind === kind && slot.index === index)
        return <article className="save-slot" key={index} aria-label={`Ô ${kind === 'manual' ? 'thủ công' : 'tự động'} ${index}`}>
          <strong>Ô {index}{kind === 'auto' && protectedIndex === index ? ' · Được bảo vệ' : ''}</strong>
          <p>{slot ? `${formatGameTime(slot.document.snapshot.world.time)} · ${slot.document.snapshot.world.locationId}` : 'Trống'}</p>
          <div className="world-buttons">
            {kind === 'manual' && <button disabled={blocked || !free} onClick={() => void run(() => session.saveManual(index), `Đã lưu ô thủ công ${index}.`)}>Lưu</button>}
            <button disabled={blocked || !slot || session.minigameActive} onClick={() => void run(() => session.load(kind, index), `Đã tải ô ${index}.`)}>Tải</button>
            <button disabled={blocked || !slot} onClick={() => void run(() => exportSlot(kind, index), 'Đã xuất tệp lưu.')}>Xuất tệp</button>
          </div>
        </article>
      })}</div>
    </section>)}
    <div className="save-import">
      <label>Nhập vào ô thủ công <select value={importIndex} onChange={event => setImportIndex(Number(event.target.value))} disabled={blocked || !free}>{Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></label>
      <label className="file-label">Chọn tệp lưu JSON <input type="file" accept=".json,application/json" disabled={blocked || !free} onChange={event => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (file) void run(async () => {
          if (file.size > 2_000_000) throw new Error('Tệp lưu vượt giới hạn 2 MB.')
          await session.importManual(importIndex, await file.text())
        }, `Đã nhập vào ô thủ công ${importIndex}. Bấm Tải để khôi phục.`)
      }} /></label>
    </div>
  </section>
}
