import { useState } from 'react'
import { ScenePlayer } from '../runtime/scene/ScenePlayer'
import { testScene } from './fixtures/sceneFixture'
import inkStory from './fixtures/ink-test.ink'
import { InkScenePlayer } from '../runtime/ink/InkScenePlayer'
import { createGameStore } from '../game/gameStore'
import { testWorld } from './fixtures/worldFixture'
import { WorldTestPanel } from './panels/WorldTestPanel'
import { EventTestPanel } from './panels/EventTestPanel'
import { eventTestWorld } from './fixtures/eventsFixture'
import { SaveTestPanel } from './panels/SaveTestPanel'
import { SaveSession } from '../features/saves/SaveSession'
import { SaveRepository } from '../features/saves/SaveRepository'
import { OfflineStatus } from '../features/offline/OfflineStatus'
import { Evt003Preview } from './previews/Evt003Preview'
import { WorldActions } from '../game/worldActions'
import { testTravel } from './fixtures/travelFixture'

const inkCameras = { closer: { x: -3, y: 0, scale: 1.08 } }

export default function DevApp() {
  const [session, setSession] = useState(0)
  const [worldStore] = useState(() => createGameStore(testWorld))
  const [eventStore] = useState(() => createGameStore(eventTestWorld))
  const [saveSession] = useState(() => new SaveSession(createGameStore(eventTestWorld), new SaveRepository('dev-events-v1')))
  const [saveActions] = useState(() => new WorldActions(saveSession, testTravel, ['DEV-LOC-A']))
  const [mode, setMode] = useState<'sys' | 'ink' | 'world' | 'events' | 'saves' | 'evt003'>(() => new URLSearchParams(window.location.search).get('scene') === 'evt003' ? 'evt003' : 'sys')
  const [characterMs, setCharacterMs] = useState(35)
  const [cameraMs, setCameraMs] = useState(1200)
  return (
    <main>
      <header><div className="eyebrow">HIGH SCHOOL AGAIN</div><h1>{mode === 'evt003' ? 'Lần đầu nhìn thấy Phương Anh' : 'Thử hệ thống thoại'}</h1>
        <p>{mode === 'evt003' ? 'Chạy cảnh sân trường hoặc căn vị trí và kích thước từng nhóm học sinh.' : 'Kiểm tra chữ hiện dần và chuyển khung nhìn trên bố cục sân trường đã duyệt.'}</p>
      </header>
      <OfflineStatus />
      <nav className="test-modes" aria-label="Chọn màn thử">
        <button aria-pressed={mode === 'evt003'} onClick={() => setMode('evt003')}>Thử cảnh Phương Anh</button>
        <button aria-pressed={mode === 'sys'} onClick={() => { setMode('sys'); setSession(session + 1) }}>Thử SYS-001</button>
        <button aria-pressed={mode === 'ink'} onClick={() => { setMode('ink'); setSession(session + 1) }}>Thử kịch bản Ink</button>
        <button aria-pressed={mode === 'world'} onClick={() => setMode('world')}>Thử trạng thái game</button>
        <button aria-pressed={mode === 'events'} onClick={() => setMode('events')}>Thử hệ thống sự kiện</button>
        <button aria-pressed={mode === 'saves'} onClick={() => setMode('saves')}>Thử lưu và tải</button>
      </nav>
      {mode === 'evt003' ? <Evt003Preview config={{ characterMs, cameraMs }} /> : mode === 'saves' ? <SaveTestPanel session={saveSession} actions={saveActions} /> : mode === 'events' ? <EventTestPanel store={eventStore} /> : mode === 'world' ? <WorldTestPanel store={worldStore} /> : mode === 'sys'
        ? <ScenePlayer key={session} scene={testScene} config={{ characterMs, cameraMs }} />
        : <InkScenePlayer key={session} json={inkStory} scene={testScene} cameras={inkCameras} config={{ characterMs, cameraMs }} />}
      {(mode === 'sys' || mode === 'ink' || mode === 'evt003') && <aside className="controls" aria-label="Cấu hình thử nghiệm">
        <label>Tốc độ chữ <output>{characterMs} ms / ký tự</output><input aria-label="Tốc độ chữ" type="range" min="10" max="100" step="5" value={characterMs} onChange={event => setCharacterMs(Number(event.target.value))} /></label>
        <label>Chuyển khung nhìn <output>{cameraMs} ms</output><input aria-label="Thời lượng chuyển khung nhìn" type="range" min="0" max="3000" step="100" value={cameraMs} onChange={event => setCameraMs(Number(event.target.value))} /></label>
        {mode !== 'evt003' && <button onClick={() => setSession(session + 1)}>Chạy lại từ đầu</button>}
      </aside>}
      <footer>{mode === 'evt003' ? 'EVT-003 dùng nội tâm đã duyệt. Thông số bố cục và tốc độ đang dùng để thử cảnh.' : 'Thông số và văn bản chỉ dùng thử kỹ thuật. Màn lưu/tải nối IndexedDB với Zustand, sự kiện và Ink.'}</footer>
    </main>
  )
}
