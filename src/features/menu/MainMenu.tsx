import { useEffect, useState } from 'react'
import menuBackground from '../../assets/images/backgrounds/menu-chinh/background.webp'
import './menu.css'

interface Props {
  muted: boolean
  onStart: () => void
  onLoad: () => void
  onSettings: () => void
  onAbout: () => void
  onMap: () => void
  onToggleMuted: () => void
  onNotice: (message: string) => void
}

function Leaf() {
  return <svg className="menu-leaf" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 22C8 23 2 15 1 3c12 0 20 6 19 19ZM21 23C20 11 29 7 38 6c0 11-7 18-17 17ZM19 25C9 23 2 28 1 38c12 0 18-5 18-13Z" fill="currentColor" /></svg>
}
function SoundIcon({ muted }: { muted: boolean }) {
  return <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h5l7-7v22l-7-7H4Z" />{muted ? <path d="m22 12 7 8m0-8-7 8" /> : <><path d="M21 11a8 8 0 0 1 0 10" /><path d="M25 7a14 14 0 0 1 0 18" /></>}</svg>
}
export function MainMenu({ muted, onStart, onLoad, onSettings, onAbout, onMap, onToggleMuted, onNotice }: Props) {
  const [active, setActive] = useState('start')
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  useEffect(() => {
    const changed = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', changed)
    return () => document.removeEventListener('fullscreenchange', changed)
  }, [])
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { onNotice('Trình duyệt chưa cho phép mở toàn màn hình.') }
  }

  const options = [
    { id: 'start', label: 'Bắt đầu', action: onStart },
    { id: 'continue', label: 'Tiếp tục', disabled: true, action: () => {} },
    { id: 'load', label: 'Tải game', action: onLoad },
    { id: 'settings', label: 'Cài đặt', action: onSettings },
    { id: 'about', label: 'Giới thiệu', action: onAbout },
  ]
  return <>
    <section className="main-menu" aria-label="Menu chính">
        <img className="menu-background" src={menuBackground} alt="" draggable={false} />
        <h1 className="menu-title" aria-label="High School Again"><span>HIGH SCHOOL</span><em>AGAIN</em></h1>
        <svg className="menu-title-stroke" viewBox="0 0 300 35" aria-hidden="true"><path d="M5 29Q145-11 293 23Q160 0 8 33Z" fill="currentColor" /></svg>
        <nav className="main-menu-options" aria-label="Menu game">
          {options.map(option => <button key={option.id} type="button" disabled={option.disabled} title={option.disabled ? 'Chưa có bản lưu để tiếp tục' : undefined} data-active={active === option.id || undefined} onPointerEnter={() => { if (!option.disabled) setActive(option.id) }} onFocus={() => setActive(option.id)} onClick={option.action}>
            {active === option.id && <Leaf />}{option.label}
          </button>)}
        </nav>
      </section>
      <div className="menu-utilities" role="group" aria-label="Âm thanh và màn hình">
        <button type="button" className="menu-map-button" onClick={onMap}>Thử bản đồ</button>
        <button type="button" aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} aria-pressed={muted} onClick={onToggleMuted}><SoundIcon muted={muted} /></button>
        <button type="button" aria-label={fullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'} aria-pressed={fullscreen} onClick={() => void toggleFullscreen()}><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 12V4h8m8 0h8v8m0 8v8h-8m-8 0H4v-8" /></svg></button>
      </div>
  </>
}
