import 'fake-indexeddb/auto'
import { describe, expect, it, vi } from 'vitest'
import { locations, locationTravel } from './locations'
import { createGameStore } from './gameStore'
import { WorldActions } from './worldActions'
import { SaveRepository } from '../features/saves/SaveRepository'
import { SaveSession } from '../features/saves/SaveSession'

describe('approved location travel', () => {
  it.each([0, -5, 7, NaN, Infinity])('rejects invalid fixed duration %s', durationMinutes => {
    const store = createGameStore({ locationIds: ['home', 'net'], initial: { locationId: 'home', time: { year: 2000, month: 1, day: 1, minuteOfDay: 0 }, relationships: {}, flags: {} } })
    const session = new SaveSession(store, new SaveRepository('unused'))
    expect(() => new WorldActions(session, { vehicles: [], routes: [{ id: 'bad', name: 'Bad', from: 'home', to: 'net', durationMinutes, vehicleIds: [] }] })).toThrow('Thời lượng cố định')
  })
  it('offers every destination both ways using the four approved connections', () => {
    const expected = [
      [0, 5, 5, 15, 20],
      [5, 0, 10, 20, 25],
      [5, 10, 0, 10, 15],
      [15, 20, 10, 0, 5],
      [20, 25, 15, 5, 0],
    ]
    expect(locationTravel.routes).toHaveLength(20)
    for (const [a, from] of locations.entries()) {
      for (const [b, to] of locations.entries()) {
        if (a === b) continue
        expect(locationTravel.routes.find(route => route.from === from.id && route.to === to.id)?.durationMinutes).toBe(expected[a][b])
      }
    }
  })
  it('saves only the final arrival, skips intermediate events, and retries failed storage without moving', async () => {
    const store = createGameStore({
      locationIds: locations.map(place => place.id),
      initial: { locationId: 'home', time: { year: 2000, month: 1, day: 1, minuteOfDay: 1430 }, relationships: {}, flags: {} },
      events: [
        { id: 'passing-net', locationId: 'net', priority: 1, repeat: 'once', combination: 'chainable', missPolicy: 'wait' },
        { id: 'arrive-beach', locationId: 'beach', priority: 1, repeat: 'once', combination: 'chainable', missPolicy: 'wait' },
      ],
    })
    const repo = new SaveRepository('map-test', `map-${crypto.randomUUID()}`)
    try {
      const session = new SaveSession(store, repo)
      await session.initialize()
      const actions = new WorldActions(session, locationTravel)
      const quote = actions.previewTravel('home-beach')
      expect(quote.durationMinutes).toBe(20)
      expect(store.getState().world.locationId).toBe('home')
      vi.spyOn(repo, 'writeAuto').mockRejectedValueOnce(new Error('Không ghi được'))
      await expect(actions.confirm(quote)).rejects.toThrow('Không ghi được')
      expect(store.getState().world.locationId).toBe('home')
      await actions.confirm(quote)
      expect(store.getState().world).toMatchObject({ locationId: 'beach', visitId: 2, time: { day: 2, minuteOfDay: 10 } })
      expect(store.getState().eventProgress.activeId).toBe('arrive-beach')
      expect(store.getState().eventProgress.history['passing-net']).toBeUndefined()
      expect((await repo.read('auto', 1)).snapshot.world.locationId).toBe('beach')
      await expect(actions.confirm(quote)).rejects.toThrow()
    } finally { await repo.close() }
  })
})
