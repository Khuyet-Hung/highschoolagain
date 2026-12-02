import type { Dispatch, SetStateAction } from 'react'
import { OfflineStatus } from '../offline/OfflineStatus'
import { MenuDialog } from './MenuDialog'
import type { Preferences } from './menuPreferences'

interface Props {
  open: boolean
  onClose: () => void
  preferences: Preferences
  setPreferences: Dispatch<SetStateAction<Preferences>>
}

export function SettingsDialog({ open, onClose, preferences, setPreferences }: Props) {
  return (
    <MenuDialog title="Cài đặt" open={open} onClose={onClose}>
      <label className="menu-setting"><span>Tốc độ chữ</span><select value={preferences.characterMs} onChange={e => setPreferences(p => ({ ...p, characterMs: Number(e.target.value) }))}><option value={60}>Chậm</option><option value={35}>Vừa</option><option value={15}>Nhanh</option></select></label>
      <label className="menu-setting"><span>Âm thanh</span><input type="checkbox" checked={!preferences.muted} onChange={e => setPreferences(p => ({ ...p, muted: !e.target.checked }))} /></label>
      <p className="menu-dialog-note">Cài đặt được giữ trên thiết bị này. Hiện chưa có nhạc nền.</p>
      <OfflineStatus />
    </MenuDialog>
  )
}
