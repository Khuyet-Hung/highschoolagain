import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import menuBackground from '../../game/assets/images/backgrounds/menu-chinh/background.webp'
import story from '../scenes/evt-003.ink'
import { buildEvt003Scene, evt003Cameras, evt003Placements } from '../scenes/evt003'
import { InkScenePlayer } from '../ink/InkScenePlayer'
import { OfflineStatus } from '../offline/OfflineStatus'
import './menu.css'

interface Preferences { muted: boolean; characterMs: number }
const preferencesKey = 'highschoolagain-preferences-v1'
function readPreferences(): Preferences {
  try {
    const value = JSON.parse(localStorage.getItem(preferencesKey) ?? 'null') as Partial<Preferences> | null
    return { muted: value?.muted === true, characterMs: [15, 35, 60].includes(value?.characterMs ?? 0) ? value!.characterMs! : 35 }
  } catch { return { muted: false, characterMs: 35 } }
}

function Leaf() {
  return <svg className="menu-leaf" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 22C8 23 2 15 1 3c12 0 20 6 19 19ZM21 23C20 11 29 7 38 6c0 11-7 18-17 17ZM19 25C9 23 2 28 1 38c12 0 18-5 18-13Z" fill="currentColor" /></svg>
}
function SoundIcon({ muted }: { muted: boolean }) {
  return <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h5l7-7v22l-7-7H4Z" />{muted ? <path d="m22 12 7 8m0-8-7 8" /> : <><path d="M21 11a8 8 0 0 1 0 10" /><path d="M25 7a14 14 0 0 1 0 18" /></>}</svg>
}
function Modal({ title, onClose, children, open = true }: { title: string; onClose: () => void; children: ReactNode; open?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current!
    if (open) dialog.showModal()
    else dialog.close()
    return () => dialog.close()
  }, [open])
  return <dialog ref={ref} className="menu-dialog" aria-labelledby={titleId} onCancel={onClose}>
    <div className="menu-dialog-heading"><h2 id={titleId}>{title}</h2><button autoFocus type="button" className="dialog-close" aria-label="Đóng" onClick={onClose}>×</button></div>
    {children}
  </dialog>
}

const openingScene = { ...buildEvt003Scene(evt003Placements), label: 'Sân trường', completionText: 'Còn tiếp.' }

export function GameApp() {
  const [screen, setScreen] = useState<'menu' | 'story' | 'end'>('menu')
  const [panel, setPanel] = useState<'settings' | 'load' | 'about' | null>(null)
  const [active, setActive] = useState('start')
  const [preferences, setPreferences] = useState(readPreferences)
  const [notice, setNotice] = useState('')
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  const [session, setSession] = useState(0)
  const finished = useCallback(() => setScreen('end'), [])

  useEffect(() => {
    try { localStorage.setItem(preferencesKey, JSON.stringify(preferences)) }
    catch { setNotice('Không thể lưu cài đặt trên thiết bị này.') }
  }, [preferences])
  useEffect(() => {
    const changed = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', changed)
    return () => document.removeEventListener('fullscreenchange', changed)
  }, [])
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { setNotice('Trình duyệt chưa cho phép mở toàn màn hình.') }
  }

  const options = [
    { id: 'start', label: 'Bắt đầu', action: () => { setSession(n => n + 1); setScreen('story') } },
    { id: 'continue', label: 'Tiếp tục', disabled: true, action: () => {} },
    { id: 'load', label: 'Tải game', action: () => setPanel('load') },
    { id: 'settings', label: 'Cài đặt', action: () => setPanel('settings') },
    { id: 'about', label: 'Giới thiệu', action: () => setPanel('about') },
  ]
  return <main className="game-shell">
    <div className="game-frame">
      {screen === 'menu' ? <section className="main-menu" aria-label="Menu chính">
        <img className="menu-background" src={menuBackground} alt="" draggable={false} />
        <h1 className="menu-title" aria-label="High School Again"><span>HIGH SCHOOL</span><em>AGAIN</em></h1>
        <svg className="menu-title-stroke" viewBox="0 0 300 35" aria-hidden="true"><path d="M5 29Q145-11 293 23Q160 0 8 33Z" fill="currentColor" /></svg>
        <nav className="main-menu-options" aria-label="Menu game">
          {options.map(option => <button key={option.id} type="button" disabled={option.disabled} title={option.disabled ? 'Chưa có bản lưu để tiếp tục' : undefined} data-active={active === option.id || undefined} onPointerEnter={() => { if (!option.disabled) setActive(option.id) }} onFocus={() => setActive(option.id)} onClick={option.action}>
            {active === option.id && <Leaf />}{option.label}
          </button>)}
        </nav>
      </section> : screen === 'story' ? <>
        <InkScenePlayer key={session} json={story} scene={openingScene} cameras={evt003Cameras} config={{ characterMs: preferences.characterMs, cameraMs: 1200 }} onComplete={finished} presentation="game" />
        <button className="story-menu-button" onClick={() => setScreen('menu')}>Menu chính</button>
      </> : <section className="chapter-end" aria-label="Kết thúc phần truyện hiện có"><p>Còn tiếp.</p><button onClick={() => setScreen('menu')}>Về menu chính</button></section>}
      {screen === 'menu' && <div className="menu-utilities" role="group" aria-label="Âm thanh và màn hình">
        <button type="button" aria-label={preferences.muted ? 'Bật âm thanh' : 'Tắt âm thanh'} aria-pressed={preferences.muted} onClick={() => setPreferences(p => ({ ...p, muted: !p.muted }))}><SoundIcon muted={preferences.muted} /></button>
        <button type="button" aria-label={fullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'} aria-pressed={fullscreen} onClick={() => void toggleFullscreen()}><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 12V4h8m8 0h8v8m0 8v8h-8m-8 0H4v-8" /></svg></button>
      </div>}
    </div>
    {notice && <p className="menu-notice" role="status">{notice}<button aria-label="Ẩn thông báo" onClick={() => setNotice('')}>×</button></p>}
    <Modal title="Cài đặt" open={panel === 'settings'} onClose={() => setPanel(null)}>
      <label className="menu-setting"><span>Tốc độ chữ</span><select value={preferences.characterMs} onChange={e => setPreferences(p => ({ ...p, characterMs: Number(e.target.value) }))}><option value={60}>Chậm</option><option value={35}>Vừa</option><option value={15}>Nhanh</option></select></label>
      <label className="menu-setting"><span>Âm thanh</span><input type="checkbox" checked={!preferences.muted} onChange={e => setPreferences(p => ({ ...p, muted: !e.target.checked }))} /></label>
      <p className="menu-dialog-note">Cài đặt được giữ trên thiết bị này. Hiện chưa có nhạc nền.</p>
      <OfflineStatus />
    </Modal>
    {panel === 'load' && <Modal title="Tải game" onClose={() => setPanel(null)}><p>Chưa có bản lưu cho phần truyện này.</p></Modal>}
    {panel === 'about' && <Modal title="High School Again" onClose={() => setPanel(null)}><p>Một visual novel lấy bối cảnh trường cấp ba vùng quê Đông Nam Bộ.</p></Modal>}
  </main>
}
