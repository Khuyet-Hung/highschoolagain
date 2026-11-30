import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { sleepMinutes, travelMinutes, WorldActions } from './actions'
import { createGameStore } from './store'
import { SaveRepository } from '../saves/repository'
import { SaveSession } from '../saves/session'
import { eventTestWorld } from '../dev/testEvents'
import { testTravel } from '../dev/testTravel'

const repos: SaveRepository[] = []
function fixture(minuteOfDay = 1315) {
  const setup = structuredClone(eventTestWorld)
  const store = createGameStore({ ...setup, initial: { ...setup.initial, time: { ...setup.initial.time, minuteOfDay } } })
  const repo = new SaveRepository('actions-test', `actions-${crypto.randomUUID()}`)
  repos.push(repo)
  const session = new SaveSession(store, repo)
  return { store, repo, session, actions: new WorldActions(session, testTravel) }
}
afterEach(async () => { await Promise.all(repos.splice(0).map(repo => repo.close())) })

describe('movement and alarm arithmetic', () => {
  it.each([[0.6, 12, 5], [2.2, 12, 15], [3, 12, 15], [3, 4, 45], [0.01, 100, 5]])('rounds %s km at %s km/h to %i minutes', (distance, speed, expected) => {
    expect(travelMinutes(distance, speed)).toBe(expected)
  })
  it.each([[0, 12], [-1, 12], [3, 0], [3, -1], [Infinity, 1], [1, NaN], [Number.MAX_VALUE, Number.MIN_VALUE]])('rejects invalid travel input %s / %s', (distance, speed) => {
    expect(() => travelMinutes(distance, speed)).toThrow()
  })
  it.each([[1380, 360, 420], [120, 480, 360], [360, 360, 1440], [1439, 0, 1], [0, 1439, 1439]])('sleeps from %i to next %i for %i minutes', (current, alarm, expected) => {
    expect(sleepMinutes(current, alarm)).toBe(expected)
  })
  it.each([-1, 1440, 0.5, NaN])('rejects invalid alarm %s', alarm => {
    expect(() => sleepMinutes(0, alarm)).toThrow()
  })
})

describe('confirmed actions through autosave and events', () => {
  it('previews both actions without changing time, visits or storage', async () => {
    const { store, repo, actions } = fixture()
    const before = store.getState()
    const travel = actions.previewTravel('DEV-A-B', 'DEV-BIKE')
    expect(travel).toMatchObject({ durationMinutes: 15, to: 'DEV-LOC-B', arrival: { minuteOfDay: 1330 } })
    expect(actions.previewTravel('DEV-A-B', 'DEV-WALK').durationMinutes).toBe(45)
    const sleep = actions.previewSleep(360)
    expect(sleep).toMatchObject({ durationMinutes: 485, arrival: { year: 2000, month: 1, day: 8, minuteOfDay: 360 } })
    expect(store.getState()).toBe(before)
    expect(await repo.list()).toEqual([])
  })
  it('saves the calculated arrival before opening a destination event', async () => {
    const { store, repo, actions } = fixture()
    await actions.confirm(actions.previewTravel('DEV-A-B', 'DEV-BIKE'))
    expect(store.getState().world).toMatchObject({ locationId: 'DEV-LOC-B', visitId: 2, time: { minuteOfDay: 1330 } })
    expect(store.getState().eventProgress.activeId).toBe('DEV-EVT-SOLO-B')
    const doc = await repo.read('auto', 1)
    expect(doc.snapshot.world.time.minuteOfDay).toBe(1330)
    expect(doc.snapshot.eventProgress.activeId).toBeNull()
  })
  it('sleeps through an event window, retains the visit, and saves the wake time', async () => {
    const { store, repo, actions } = fixture()
    await actions.confirm(actions.previewSleep(360))
    expect(store.getState().world).toMatchObject({ locationId: 'DEV-LOC-A', visitId: 1, time: { day: 8, minuteOfDay: 360 } })
    expect(store.getState().eventProgress.activeId).toBeNull()
    expect(store.getState().eventProgress.history).toEqual({})
    expect((await repo.read('auto', 1)).snapshot.world).toEqual(store.getState().world)
  })
  it('opens an event valid at wake time and never adds a visit', async () => {
    const { store, actions } = fixture(360)
    await actions.confirm(actions.previewSleep(1320))
    expect(store.getState().world.visitId).toBe(1)
    expect(store.getState().eventProgress.activeId).toBe('DEV-EVT-FIRST')
  })
  it('equal alarm time sleeps 24 hours with the same calendar/visit rules', async () => {
    const { store, actions } = fixture(360)
    await actions.confirm(actions.previewSleep(360))
    expect(store.getState().world).toMatchObject({ visitId: 1, time: { day: 8, minuteOfDay: 360 } })
  })
  it('rejects forged, stale and double-confirmed previews', async () => {
    const { store, session, actions } = fixture()
    const preview = actions.previewSleep(360)
    await expect(actions.confirm({ ...preview })).rejects.toThrow('xem trước')
    await session.saveManual(1)
    await session.load('manual', 1)
    await expect(actions.confirm(preview)).rejects.toThrow('Trạng thái đã thay đổi')
    const fresh = actions.previewSleep(360)
    await actions.confirm(fresh)
    await expect(actions.confirm(fresh)).rejects.toThrow('Trạng thái đã thay đổi')
    expect(store.getState().world.time.day).toBe(8)
  })
  it('retains state after disk failure and permits retrying the same preview', async () => {
    const { store, repo, actions } = fixture()
    const preview = actions.previewTravel('DEV-A-B', 'DEV-BIKE')
    const before = store.getState()
    vi.spyOn(repo, 'writeAuto').mockRejectedValueOnce(new Error('Disk failed'))
    await expect(actions.confirm(preview)).rejects.toThrow('Disk failed')
    expect(store.getState()).toBe(before)
    await actions.confirm(preview)
    expect(store.getState().world.locationId).toBe('DEV-LOC-B')
  })
  it('blocks movement and sleep during a scene or minigame', async () => {
    const { session, actions } = fixture()
    const sleep = actions.previewSleep(360)
    await session.beginMinigame()
    await expect(actions.confirm(sleep)).rejects.toThrow('tự do')
    await session.abortMinigame()
    await actions.confirm(actions.previewTravel('DEV-A-B', 'DEV-BIKE'))
    await expect(actions.confirm(actions.previewSleep(360))).rejects.toThrow('tự do')
  })
  it('rejects routes not at the current location and unavailable vehicles', () => {
    const { actions, session } = fixture()
    expect(() => actions.previewTravel('DEV-B-A', 'DEV-BIKE')).toThrow('không khả dụng')
    expect(() => actions.previewTravel('DEV-A-B', 'missing')).toThrow('không khả dụng')
    const bad = structuredClone(testTravel)
    Object.assign(bad.routes[0], { to: 'missing' })
    expect(() => new WorldActions(session, bad)).toThrow('Địa điểm')
  })
})
