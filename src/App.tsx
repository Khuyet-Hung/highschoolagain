import { useState } from 'react'
import { ScenePlayer } from './scene/ScenePlayer'
import { testScene } from './dev/testScene'
import inkStory from './dev/ink-test.ink'
import { InkScenePlayer } from './ink/InkScenePlayer'
import { createGameStore } from './game/store'
import { testWorld } from './dev/testWorld'
import { WorldTestPanel } from './dev/WorldTestPanel'
import { EventTestPanel } from './dev/EventTestPanel'
import { eventTestWorld } from './dev/testEvents'
import { SaveTestPanel } from './dev/SaveTestPanel'
import { SaveSession } from './saves/session'
import { SaveRepository } from './saves/repository'
import { OfflineStatus } from './offline/OfflineStatus'

const inkCameras = { closer: { x: -3, y: 0, scale: 1.08 } }

export function App() {
  const [session, setSession] = useState(0)
  const [worldStore] = useState(() => createGameStore(testWorld))
  const [eventStore] = useState(() => createGameStore(eventTestWorld))
  const [saveSession] = useState(() => new SaveSession(createGameStore(eventTestWorld), new SaveRepository('dev-events-v1')))
  const [mode, setMode] = useState<'sys' | 'ink' | 'world' | 'events' | 'saves'>('sys')
  const [characterMs, setCharacterMs] = useState(35)
  const [cameraMs, setCameraMs] = useState(1200)
  return (
    <main>
      <header><div className="eyebrow">HIGH SCHOOL AGAIN</div><h1>Thử hệ thống thoại</h1>
        <p>Kiểm tra chữ hiện dần và chuyển khung nhìn trên bố cục sân trường đã duyệt.</p>
      </header>
      <OfflineStatus />
      <nav className="test-modes" aria-label="Chọn màn thử">
        <button aria-pressed={mode === 'sys'} onClick={() => { setMode('sys'); setSession(session + 1) }}>Thử SYS-001</button>
        <button aria-pressed={mode === 'ink'} onClick={() => { setMode('ink'); setSession(session + 1) }}>Thử kịch bản Ink</button>
        <button aria-pressed={mode === 'world'} onClick={() => setMode('world')}>Thử trạng thái game</button>
        <button aria-pressed={mode === 'events'} onClick={() => setMode('events')}>Thử hệ thống sự kiện</button>
        <button aria-pressed={mode === 'saves'} onClick={() => setMode('saves')}>Thử lưu và tải</button>
      </nav>
      {mode === 'saves' ? <SaveTestPanel session={saveSession} /> : mode === 'events' ? <EventTestPanel store={eventStore} /> : mode === 'world' ? <WorldTestPanel store={worldStore} /> : mode === 'sys'
        ? <ScenePlayer key={session} scene={testScene} config={{ characterMs, cameraMs }} />
        : <InkScenePlayer key={session} json={inkStory} scene={testScene} cameras={inkCameras} config={{ characterMs, cameraMs }} />}
      {(mode === 'sys' || mode === 'ink') && <aside className="controls" aria-label="Cấu hình thử nghiệm">
        <label>Tốc độ chữ <output>{characterMs} ms / ký tự</output><input aria-label="Tốc độ chữ" type="range" min="10" max="100" step="5" value={characterMs} onChange={event => setCharacterMs(Number(event.target.value))} /></label>
        <label>Chuyển khung nhìn <output>{cameraMs} ms</output><input aria-label="Thời lượng chuyển khung nhìn" type="range" min="0" max="3000" step="100" value={cameraMs} onChange={event => setCameraMs(Number(event.target.value))} /></label>
        <button onClick={() => setSession(session + 1)}>Chạy lại từ đầu</button>
      </aside>}
      <footer>Thông số và văn bản chỉ dùng thử kỹ thuật. Màn lưu/tải nối IndexedDB với Zustand, sự kiện và Ink.</footer>
    </main>
  )
}
