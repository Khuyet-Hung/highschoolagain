import { useMemo, useState } from 'react'
import { useStore } from 'zustand'
import mapImage from '../../assets/images/backgrounds/ban-do/ban-do.webp'
import { locations } from '../../game/locations'
import type { ActionPreview, WorldActions } from '../../game/worldActions'
import type { SaveSession } from '../saves/SaveSession'
import './location-map.css'

function clock(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`
}

export function LocationMap({ session, actions, ready, onClose }: {
  session: SaveSession; actions: WorldActions; ready: boolean; onClose: () => void
}) {
  const world = useStore(session.store, state => state.world)
  const activeId = useStore(session.store, state => state.eventProgress.activeId)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const current = locations.find(place => place.id === world.locationId)!
  const selected = locations.find(place => place.id === selectedId)
  const preview = useMemo((): ActionPreview | null => {
    if (!selected || selected.id === world.locationId) return null
    const route = actions.routesFrom(world.locationId).find(route => route.to === selected.id)
    return route ? actions.previewTravel(route.id) : null
  }, [actions, world, selected])
  const locked = busy || !ready || !!activeId || session.minigameActive
  async function travel() {
    if (!preview || locked) return
    setBusy(true); setError('')
    try {
      await actions.confirm(preview)
      setNotice(`Đã đến ${selected!.name} · ${preview.durationMinutes} phút di chuyển.`)
      setSelectedId(null)
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)) }
    finally { setBusy(false) }
  }
  return <section className="location-map" aria-label="Bản đồ di chuyển">
    <header className="map-heading">
      <div><p className="map-eyebrow">KHÁM PHÁ MIỀN QUÊ</p><h1>Bản đồ địa điểm</h1></div>
      <div className="map-heading-actions"><time aria-label="Giờ trong game">{clock(world.time.minuteOfDay)}</time><button disabled={busy} onClick={onClose}>Đóng bản đồ</button></div>
    </header>
    <div className="map-canvas">
      <img src={mapImage} alt="Bản đồ thị trấn ven biển, nhà Hưng và tạp hóa bên trái, tiệm net ở giữa, trường và bãi biển bên phải." draggable={false} />
      <nav className="map-pins" aria-label="Chọn địa điểm">
        {locations.map(place => <button key={place.id} type="button"
          className="map-pin" style={{ left: `${place.x}%`, top: `${place.y}%` }}
          aria-label={place.name} aria-pressed={selectedId === place.id}
          aria-current={world.locationId === place.id ? 'location' : undefined}
          disabled={locked}
          onClick={() => { setSelectedId(place.id); setError('') }}>
          <span className="map-pin-dot" aria-hidden="true" /><span className="map-pin-label">{place.name}{world.locationId === place.id && <small>Đang ở đây</small>}</span>
        </button>)}
      </nav>
    </div>
    <div className="map-travel-panel" aria-label="Thông tin di chuyển">
      <div className="map-travel-details">
        <p className="map-current">Vị trí hiện tại: <strong>{current.name}</strong></p>
        {selected ? <><h2>{selected.name}</h2>{preview ? <p><strong>{preview.durationMinutes} phút</strong> di chuyển · Đến lúc <strong>{clock(preview.arrival.minuteOfDay)}</strong>{preview.arrival.day !== preview.departure.day && ' · ngày hôm sau'}</p> : <p>Bạn đang ở địa điểm này.</p>}</> : <><h2>Bạn muốn đi đâu?</h2><p>Chọn một địa điểm trên bản đồ để xem thời gian di chuyển.</p></>}
      </div>
      <button className="map-go" disabled={locked || !preview} onClick={() => void travel()}>{busy ? 'Đang di chuyển…' : 'Đi đến'}</button>
    </div>
    <div className="map-feedback" aria-live="polite" role="status">{!ready ? 'Đang chuẩn bị bản đồ…' : activeId ? 'Có sự kiện tại địa điểm hiện tại. Hoàn tất sự kiện để tiếp tục di chuyển.' : notice}</div>
    {error && <p className="map-error" role="alert">{error} Bạn có thể bấm Đi đến để thử lại.</p>}
  </section>
}
