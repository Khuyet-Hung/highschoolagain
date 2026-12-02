import { useEffect, useState } from 'react'
import { createGameStore } from '../../game/gameStore'
import { WorldActions } from '../../game/worldActions'
import { locations, locationTravel } from '../../game/locations'
import { SaveSession } from '../saves/SaveSession'
import { SaveRepository } from '../saves/SaveRepository'
import { LocationMap } from './LocationMap'

export function MapPreview({ onClose }: { onClose: () => void }) {
  const [session] = useState(() => new SaveSession(createGameStore({
    locationIds: locations.map(place => place.id),
    // Preview fixture only: not the story's start date/time or entry location.
    initial: { time: { year: 2000, month: 1, day: 1, minuteOfDay: 780 }, locationId: 'home', relationships: {}, flags: {} },
  }), new SaveRepository('map-preview-v1')))
  const [actions] = useState(() => new WorldActions(session, locationTravel))
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  async function initialize() {
    setError('')
    try { await session.initialize(); setReady(true) }
    catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)) }
  }
  useEffect(() => { void initialize() }, [session])
  return <main className="map-preview-shell">
    <p className="map-preview-note">Bản thử bản đồ · Chưa nối vào mạch truyện</p>
    {error && <p role="alert">{error} <button onClick={() => void initialize()}>Thử lại</button></p>}
    <LocationMap session={session} actions={actions} ready={ready} onClose={onClose} />
  </main>
}
