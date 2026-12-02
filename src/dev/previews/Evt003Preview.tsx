import { useMemo, useState } from 'react'
import story from '../../content/events/evt-003/evt-003.ink'
import { buildEvt003Scene, evt003Actors, evt003Cameras, evt003Placements, EVT003_WORLD_WIDTH } from '../../content/events/evt-003/evt-003.scene'
import type { Placement } from '../../content/events/evt-003/evt-003.scene'
import { InkScenePlayer } from '../../runtime/ink/InkScenePlayer'
import { ScenePlayer } from '../../runtime/scene/ScenePlayer'
import type { PlaybackConfig } from '../../runtime/scene/sceneTypes'

export function Evt003Preview({ config }: { config: PlaybackConfig }) {
  const [placements, setPlacements] = useState(() => evt003Placements.map(p => ({ ...p })))
  const [selected, setSelected] = useState('phuong-anh')
  const [view, setView] = useState<'play' | 'opening' | 'reveal'>('play')
  const [revision, setRevision] = useState(0)
  const scene = useMemo(() => buildEvt003Scene(placements), [placements])
  const current = placements.find(p => p.id === selected)!
  function change(values: Partial<Placement>) {
    setPlacements(previous => previous.map(p => p.id === selected ? { ...p, ...values } : p))
  }
  function downloadLayout() {
    const blob = new Blob([JSON.stringify({ scene: scene.id, coordinateSpace: 'viewport-16:9-percent', cameras: evt003Cameras, placements }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = 'evt-003-layout.json'; link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <section className="evt-preview" aria-label="Bản thử gặp Phương Anh">
    <div className="preview-toolbar" role="group" aria-label="Chế độ xem EVT-003">
      <button aria-pressed={view === 'play'} onClick={() => { setView('play'); setRevision(r => r + 1) }}>Chạy kịch bản EVT-003</button>
      <button aria-pressed={view === 'opening'} onClick={() => setView('opening')}>Căn khung đầu</button>
      <button aria-pressed={view === 'reveal'} onClick={() => setView('reveal')}>Căn khung thấy Phương Anh</button>
    </div>
    {view === 'play'
      ? <InkScenePlayer key={revision} json={story} scene={scene} cameras={evt003Cameras} config={config} />
      : <ScenePlayer key={view} scene={{ ...scene, initialCamera: evt003Cameras[view], steps: [] }} config={config} layoutOnly />}
    {view !== 'play' && <aside className="layout-controls" aria-label="Căn bố cục EVT-003">
      <label>Lớp nhân vật <select value={selected} onChange={e => setSelected(e.target.value)}>
        {evt003Actors.map(actor => <option key={actor.id} value={actor.id}>{actor.name}</option>)}
      </select></label>
      <label><input type="checkbox" checked={current.visible} onChange={e => change({ visible: e.target.checked })} /> Hiện lớp đã chọn</label>
      <div className="layout-sliders">
        <label>Vị trí ngang <output>{current.x.toFixed(1)}%</output><input aria-label="Vị trí ngang" type="range" min="0" max={EVT003_WORLD_WIDTH} step="0.5" value={current.x} onChange={e => change({ x: Number(e.target.value) })} /></label>
        <label>Vị trí chân <output>{current.feet.toFixed(1)}%</output><input aria-label="Vị trí chân" type="range" min="45" max="85" step="0.5" value={current.feet} onChange={e => change({ feet: Number(e.target.value) })} /></label>
        <label>Chiều cao ảnh <output>{current.height.toFixed(1)}%</output><input aria-label="Chiều cao ảnh" type="range" min="8" max="36" step="0.5" value={current.height} onChange={e => change({ height: Number(e.target.value) })} /></label>
      </div>
      <div className="world-buttons">
        <button onClick={() => setPlacements(evt003Placements.map(p => ({ ...p })))}>Khôi phục bố cục thử</button>
        <button onClick={downloadLayout}>Tải bố cục JSON</button>
      </div>
      <p>Thay đổi áp dụng khi chạy lại kịch bản. Thông số tính theo khung 16:9, giữ tỷ lệ ảnh. Tải JSON để giữ bố cục trước khi rời màn thử.</p>
    </aside>}
    <p className="preview-note">Bản thử dùng kịch bản đã chốt và 8 nhóm học sinh tĩnh. Bố cục đang căn chỉnh; chưa nối sang EVT-004 hoặc lưu tiến trình chơi.</p>
  </section>
}
