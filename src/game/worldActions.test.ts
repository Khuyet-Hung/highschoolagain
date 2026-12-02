import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { sleepMinutes, travelMinutes, WorldActions } from './worldActions'
import { createGameStore } from './gameStore'
import { SaveRepository } from '../features/saves/SaveRepository'
import { SaveSession } from '../features/saves/SaveSession'
import { eventTestWorld } from '../dev/fixtures/eventsFixture'
import { testTravel } from '../dev/fixtures/travelFixture'
import { wakeBands, wakePosition, wakeResult } from './sleep'

const repos: SaveRepository[] = []
function fixture(minuteOfDay = 1315) {
  const setup = structuredClone(eventTestWorld)
  const store = createGameStore({ ...setup, initial: { ...setup.initial, time: { ...setup.initial.time, minuteOfDay } } })
  const repo = new SaveRepository('actions-test', `actions-${crypto.randomUUID()}`)
  repos.push(repo)
  const session = new SaveSession(store, repo)
  return { store, repo, session, actions: new WorldActions(session, testTravel, ['DEV-LOC-A']) }
}
async function sleepAndWake(actions: WorldActions, alarm: number, position = 0.5) {
  await actions.confirm(actions.previewSleep(alarm))
  actions.stopSleep(position)
  await actions.finishSleep()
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
    await sleepAndWake(actions, 360)
    expect(store.getState().world).toMatchObject({ locationId: 'DEV-LOC-A', visitId: 1, time: { day: 8, minuteOfDay: 360 } })
    expect(store.getState().eventProgress.activeId).toBeNull()
    expect(store.getState().eventProgress.history).toEqual({})
    expect((await repo.read('auto', 2)).snapshot.world).toEqual(store.getState().world)
  })
  it('opens an event valid at wake time and never adds a visit', async () => {
    const { store, actions } = fixture(120)
    await sleepAndWake(actions, 1320)
    expect(store.getState().world.visitId).toBe(1)
    expect(store.getState().eventProgress.activeId).toBe('DEV-EVT-FIRST')
  })
  it('equal alarm time sleeps 24 hours with the same calendar/visit rules', async () => {
    const { store, actions } = fixture(1260)
    await sleepAndWake(actions, 1260)
    expect(store.getState().world).toMatchObject({ visitId: 1, time: { day: 8, minuteOfDay: 1260 } })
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
    actions.stopSleep(0.5)
    await actions.finishSleep()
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
    expect(() => actions.previewSleep(360)).toThrow('trong phòng')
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

describe('wake-up minigame', () => {
  it.each([[1259, false], [1260, true], [1439, true], [0, true], [359, true], [360, false]])('allows sleep at %i: %s', (minute, allowed) => {
    const { actions } = fixture(minute)
    expect(actions.canSleep).toBe(allowed)
    if (!allowed) expect(() => actions.previewSleep(360)).toThrow()
  })
  it('rejects a bedroom outside the location registry', () => {
    const { session } = fixture()
    expect(() => new WorldActions(session, testTravel, ['missing'])).toThrow('Địa điểm')
  })
  it('narrows green for shorter sleep and keeps both green edges winning', () => {
    const width = (minutes: number) => { const green = wakeBands(minutes)[3]; return green.end - green.start }
    expect(width(480)).toBeGreaterThan(width(360))
    expect(width(360)).toBeGreaterThan(width(240))
    expect(width(1)).toBeCloseTo(0.08)
    expect(width(1440)).toBeCloseTo(0.24)
    const green = wakeBands(480)[3]
    expect(wakeResult(480, green.start).delayMinutes).toBe(0)
    expect(wakeResult(480, green.end).delayMinutes).toBe(0)
    expect([0, 350, 700, 1050, 1400, 1750, 2100, 2450, 2800].map(wakePosition))
      .toEqual([0, 0.25, 0.5, 0.75, 0, 0.25, 0.5, 0.75, 0])
    expect(() => wakeResult(480, NaN)).toThrow()
  })
  it.each([[0.5, 0], [0.35, 15], [0.25, 30], [0, 60], [1, 60]])('applies position %s as %i minutes late, once, and saves the actual wake time', async (position, delay) => {
    const { actions, store, repo, session } = fixture(1260)
    await actions.confirm(actions.previewSleep(360))
    expect(store.getState().world.time.minuteOfDay).toBe(1260)
    expect(session.minigameActive).toBe(true)
    expect(await repo.protectedSlot()).toBe(1)
    actions.stopSleep(position)
    actions.stopSleep(0.5)
    expect(actions.sleepAttempt?.result?.delayMinutes).toBe(delay)
    await actions.finishSleep()
    expect(store.getState().world).toMatchObject({ visitId: 1, time: { day: 8, minuteOfDay: 360 + delay } })
    expect((await repo.read('auto', 2)).snapshot.world.time.minuteOfDay).toBe(360 + delay)
    expect(await repo.protectedSlot()).toBeNull()
    await expect(actions.finishSleep()).rejects.toThrow()
  })
  it('evaluates events only at actual wake time, not at the alarm', async () => {
    const setup = structuredClone(eventTestWorld)
    const store = createGameStore({ ...setup, initial: { ...setup.initial, time: { ...setup.initial.time, minuteOfDay: 1380 } }, events: [
      { ...setup.events![0], id: 'MORNING', window: { start: 360, end: 390 } },
    ] })
    const repo = new SaveRepository('wake-event', `wake-${crypto.randomUUID()}`)
    repos.push(repo)
    const actions = new WorldActions(new SaveSession(store, repo), testTravel, ['DEV-LOC-A'])
    await sleepAndWake(actions, 360, 0)
    expect(store.getState().eventProgress.activeId).toBeNull()
    expect(store.getState().eventProgress.history).toEqual({})
  })
  it('retains the same stopped result after a save failure and retries without replay', async () => {
    const { actions, repo, store } = fixture()
    await actions.confirm(actions.previewSleep(360))
    actions.stopSleep(0)
    vi.spyOn(repo, 'writeAuto').mockRejectedValueOnce(new Error('Disk failed'))
    await expect(actions.finishSleep()).rejects.toThrow('Disk failed')
    expect(store.getState().world.time.minuteOfDay).toBe(1315)
    expect(actions.sleepAttempt?.result?.delayMinutes).toBe(60)
    await actions.finishSleep()
    expect(store.getState().world.time.minuteOfDay).toBe(420)
  })
  it('restores the bedtime checkpoint on abort and on recovery after closing the game', async () => {
    const { actions, session, store, repo } = fixture()
    const before = store.getState().world
    await actions.confirm(actions.previewSleep(360))
    await expect(actions.finishSleep()).rejects.toThrow('chốt vạch')
    await actions.abortSleep()
    expect(store.getState().world).toEqual(before)
    expect(session.minigameActive).toBe(false)
    await actions.confirm(actions.previewSleep(360))
    const recovered = new SaveSession(createGameStore(eventTestWorld), repo)
    await recovered.initialize()
    expect(recovered.store.getState().world).toEqual(before)
    expect(await repo.protectedSlot()).toBeNull()
  })
})
