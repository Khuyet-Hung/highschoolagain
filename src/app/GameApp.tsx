import { useCallback, useEffect, useState } from 'react'
import { MainMenu } from '../features/menu/MainMenu'
import { SettingsDialog } from '../features/menu/SettingsDialog'
import { LoadDialog } from '../features/menu/LoadDialog'
import { AboutDialog } from '../features/menu/AboutDialog'
import { preferencesKey, readPreferences } from '../features/menu/menuPreferences'
import story from '../content/events/evt-003/evt-003.ink'
import { buildEvt003Scene, evt003Cameras, evt003Placements } from '../content/events/evt-003/evt-003.scene'
import { InkScenePlayer } from '../runtime/ink/InkScenePlayer'
import { MapPreview } from '../features/map/MapPreview'

const openingScene = { ...buildEvt003Scene(evt003Placements), label: 'Sân trường', completionText: 'Còn tiếp.' }

export function GameApp() {
  const [screen, setScreen] = useState<'menu' | 'story' | 'end' | 'map'>(() => new URLSearchParams(location.search).get('map') === '1' ? 'map' : 'menu')
  const [panel, setPanel] = useState<'settings' | 'load' | 'about' | null>(null)
  const [preferences, setPreferences] = useState(readPreferences)
  const [notice, setNotice] = useState('')
  const [session, setSession] = useState(0)
  const finished = useCallback(() => setScreen('end'), [])

  useEffect(() => {
    try { localStorage.setItem(preferencesKey, JSON.stringify(preferences)) }
    catch { setNotice('Không thể lưu cài đặt trên thiết bị này.') }
  }, [preferences])
  if (screen === 'map') return <MapPreview onClose={() => setScreen('menu')} />
  return <main className="game-shell">
    <div className="game-frame">
      {screen === 'menu' ? <MainMenu
        muted={preferences.muted}
        onStart={() => { setSession(n => n + 1); setScreen('story') }}
        onLoad={() => setPanel('load')}
        onSettings={() => setPanel('settings')}
        onAbout={() => setPanel('about')}
        onMap={() => setScreen('map')}
        onToggleMuted={() => setPreferences(p => ({ ...p, muted: !p.muted }))}
        onNotice={setNotice}
      /> : screen === 'story' ? <>
        <InkScenePlayer key={session} json={story} scene={openingScene} cameras={evt003Cameras} config={{ characterMs: preferences.characterMs, cameraMs: 1200 }} onComplete={finished} presentation="game" />
        <button className="story-menu-button" onClick={() => setScreen('menu')}>Menu chính</button>
      </> : <section className="chapter-end" aria-label="Kết thúc phần truyện hiện có"><p>Còn tiếp.</p><button onClick={() => setScreen('menu')}>Về menu chính</button></section>}
    </div>
    {notice && <p className="menu-notice" role="status">{notice}<button aria-label="Ẩn thông báo" onClick={() => setNotice('')}>×</button></p>}
    <SettingsDialog open={panel === 'settings'} onClose={() => setPanel(null)} preferences={preferences} setPreferences={setPreferences} />
    {panel === 'load' && <LoadDialog onClose={() => setPanel(null)} />}
    {panel === 'about' && <AboutDialog onClose={() => setPanel(null)} />}
  </main>
}
