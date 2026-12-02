import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createGameStore } from '../../game/gameStore'
import { eventTestWorld } from '../../dev/fixtures/eventsFixture'
import { testWorld } from '../../dev/fixtures/worldFixture'
import { SaveRepository } from './SaveRepository'
import { SaveSession } from './SaveSession'
import { makeSaveDocument, readSaveDocument } from './saveDocument'

const repositories: SaveRepository[] = []
function fixture(setup = eventTestWorld, name = `test-${crypto.randomUUID()}`) {
  const store = createGameStore(setup)
  const repo = new SaveRepository('test-content-v1', name)
  repositories.push(repo)
  return { store, repo, session: new SaveSession(store, repo), name }
}
afterEach(async () => { await Promise.all(repositories.splice(0).map(repo => repo.close())) })

describe('IndexedDB slots and rotation', () => {
  it('stores exactly 10 manual slots and rejects out-of-range indexes', async () => {
    const { store, repo, session } = fixture(testWorld)
    await session.initialize()
    for (let index = 1; index <= 10; index++) await session.saveManual(index)
    expect((await repo.list()).filter(slot => slot.kind === 'manual')).toHaveLength(10)
    expect((await repo.read('manual', 10)).snapshot.world).toEqual(store.getState().world)
    await expect(session.saveManual(0)).rejects.toThrow('Ô lưu')
    await expect(session.saveManual(11)).rejects.toThrow('Ô lưu')
    await expect(repo.read('auto', 4)).rejects.toThrow('Ô lưu')
    await expect(repo.read('auto', 1)).rejects.toThrow('trống')
  })

  it('rotates three autosaves with an atomic persisted cursor across connections', async () => {
    const { store, repo, name } = fixture(testWorld)
    const doc = makeSaveDocument(store.checkpoint(), repo.contentId)
    expect(await repo.writeAuto(doc)).toBe(1)
    expect(await repo.writeAuto(doc)).toBe(2)
    expect(await repo.writeAuto(doc)).toBe(3)
    await repo.close()
    const reopened = new SaveRepository(repo.contentId, name)
    repositories.push(reopened)
    expect(await reopened.writeAuto(doc)).toBe(1)
    expect((await reopened.list()).filter(slot => slot.kind === 'auto')).toHaveLength(3)
    const other = new SaveRepository(repo.contentId, name)
    repositories.push(other)
    const indexes = await Promise.all([reopened.writeAuto(doc), other.writeAuto(doc)])
    expect(indexes).toEqual([2, 3])
  })

  it('does not mix different content namespaces', async () => {
    const { session, name } = fixture(testWorld)
    await session.saveManual(1)
    const other = new SaveRepository('other-content', name)
    repositories.push(other)
    expect(await other.list()).toEqual([])
  })
})

describe('save lifecycle and recovery', () => {
  it('persists the pre-event checkpoint before publishing an active scene', async () => {
    const { store, session, repo } = fixture()
    const original = repo.writeAuto.bind(repo)
    let release!: () => void
    vi.spyOn(repo, 'writeAuto').mockImplementation(async doc => {
      await new Promise<void>(resolve => { release = resolve })
      return original(doc)
    })
    const pending = session.applyResult({ durationMinutes: 5 })
    expect(store.getState().eventProgress.activeId).toBeNull()
    expect(store.getState().world.time.minuteOfDay).toBe(1315)
    release()
    await pending
    expect(store.getState().eventProgress.activeId).toBe('DEV-EVT-FIRST')
    const saved = await repo.read('auto', 1)
    expect(saved.snapshot.eventProgress.activeId).toBeNull()
    expect(saved.snapshot.eventProgress.history).toEqual({})
    expect(saved.snapshot.world.time.minuteOfDay).toBe(1320)
  })

  it('saves once before the chain, then at its end, and replays the chain on reload', async () => {
    const { store, session, repo, name } = fixture()
    await session.applyResult({ durationMinutes: 5 })
    await expect(session.saveManual(1)).rejects.toThrow('tự do')
    await session.completeEvent('DEV-EVT-FIRST', { flagChanges: { 'DEV-FLAG': true }, relationshipDeltas: { 'DEV-CHAR': 1 } })
    expect((await repo.list()).length).toBe(1)
    expect(store.getState().eventProgress.activeId).toBe('DEV-EVT-NEXT')
    const fresh = fixture(eventTestWorld, name)
    await fresh.session.load('auto', 1)
    expect(fresh.store.getState().eventProgress.activeId).toBe('DEV-EVT-FIRST')
    expect(fresh.store.getState().world.relationships['DEV-CHAR']).toBe(0)
    for (const id of ['DEV-EVT-NEXT', 'DEV-EVT-VISIT', 'DEV-EVT-DAILY']) await session.completeEvent(id)
    expect((await repo.list()).length).toBe(2)
    expect(store.getState().eventProgress.activeId).toBeNull()
    await session.saveManual(1)
    await session.startNew()
    await session.load('manual', 1)
    expect(store.getState().eventProgress.history['DEV-EVT-FIRST'].count).toBe(1)
    expect(store.getState().world.relationships['DEV-CHAR']).toBe(1)
    expect(store.getState().eventProgress.visit.played).toBe(4)
    expect(store.getState().eventProgress.activeId).toBeNull()
  })

  it('preserves exclusive visit locks when loading', async () => {
    const { store, session } = fixture()
    await session.applyResult({ durationMinutes: 15, destinationId: 'DEV-LOC-B' })
    await session.completeEvent('DEV-EVT-SOLO-B')
    await session.saveManual(1)
    await session.startNew()
    await session.load('manual', 1)
    store.getState().checkEvents()
    expect(store.getState().eventProgress.visit.exclusive).toBe(true)
    expect(store.getState().eventProgress.activeId).toBeNull()
  })

  it('leaves the current state unchanged when an autosave fails and permits retry', async () => {
    const { store, session, repo } = fixture()
    const before = store.getState()
    const write = vi.spyOn(repo, 'writeAuto').mockRejectedValueOnce(new Error('QuotaExceededError'))
    await expect(session.applyResult({ durationMinutes: 5 })).rejects.toThrow('QuotaExceededError')
    expect(store.getState()).toBe(before)
    write.mockRestore()
    await session.applyResult({ durationMinutes: 5 })
    expect(store.getState().world.time.minuteOfDay).toBe(1320)
  })

  it('does not mark the final event complete if the end-of-chain autosave fails', async () => {
    const { store, session, repo } = fixture()
    await session.applyResult({ durationMinutes: 15, destinationId: 'DEV-LOC-B' })
    const before = store.getState()
    vi.spyOn(repo, 'writeAuto').mockRejectedValueOnce(new Error('write failed'))
    await expect(session.completeEvent('DEV-EVT-SOLO-B')).rejects.toThrow('write failed')
    expect(store.getState()).toBe(before)
    await session.completeEvent('DEV-EVT-SOLO-B')
    expect(store.getState().eventProgress.history['DEV-EVT-SOLO-B'].count).toBe(1)
  })

  it('rejects overlapping commands rather than applying an action twice', async () => {
    const { session, repo } = fixture(testWorld)
    const original = repo.writeManual.bind(repo)
    let release!: () => void
    vi.spyOn(repo, 'writeManual').mockImplementation(async (...args) => {
      await new Promise<void>(resolve => { release = resolve })
      return original(...args)
    })
    const saving = session.saveManual(1)
    await expect(session.applyResult({ durationMinutes: 5 })).rejects.toThrow('Đang xử lý')
    release()
    await saving
  })
})

describe('minigame checkpoints', () => {
  it('protects one of the three auto slots and restores everything on abort', async () => {
    const { store, session, repo } = fixture(testWorld)
    const before = store.checkpoint()
    await session.beginMinigame()
    const protectedIndex = await repo.protectedSlot()
    expect(protectedIndex).toBe(1)
    const original = await repo.read('auto', 1)
    for (let i = 0; i < 6; i++) {
      const index = await repo.writeAuto(makeSaveDocument(before, repo.contentId))
      expect(index).not.toBe(1)
    }
    expect(await repo.read('auto', 1)).toEqual(original)
    await expect(session.saveManual(1)).rejects.toThrow('tự do')
    await expect(session.applyResult({ durationMinutes: 5 })).rejects.toThrow()
    await session.abortMinigame()
    expect(store.checkpoint()).toEqual(before)
    expect(await repo.protectedSlot()).toBeNull()
  })

  it('applies results only on completion and resumes the normal rotation', async () => {
    const { store, session, repo } = fixture(testWorld)
    await session.beginMinigame()
    expect(store.getState().world.relationships['DEV-CHAR']).toBe(0)
    await session.finishMinigame({ durationMinutes: 5, relationshipDeltas: { 'DEV-CHAR': 2 } })
    expect(store.getState().world.relationships['DEV-CHAR']).toBe(2)
    expect(store.getState().world.time.day).toBe(2)
    expect(await repo.protectedSlot()).toBeNull()
    expect(session.minigameActive).toBe(false)
  })

  it('recovers the protected pre-game snapshot after reopening the application', async () => {
    const { session, name, store } = fixture(testWorld)
    await session.applyResult({ durationMinutes: 5, flagChanges: { 'DEV-FLAG': true } })
    const expected = store.checkpoint()
    await session.beginMinigame()
    const fresh = fixture(testWorld, name)
    await fresh.session.initialize()
    expect(fresh.store.checkpoint()).toEqual(expected)
    expect(await fresh.repo.protectedSlot()).toBeNull()
  })
})

describe('versioned files and snapshot validation', () => {
  it('exports/imports a manual slot without mutating the running game', async () => {
    const { session, store } = fixture(testWorld)
    await session.saveManual(1)
    const exported = await session.exportSlot('manual', 1)
    await session.applyResult({ durationMinutes: 5 })
    const before = store.getState()
    await session.importManual(2, exported)
    expect(store.getState()).toBe(before)
    await session.load('manual', 2)
    expect(store.getState().world.time).toEqual(testWorld.initial.time)
  })

  it.each(['version', 'content', 'location', 'date', 'relationship', 'flag', 'active', 'history', 'visit', 'lock'])('rejects invalid %s without overwriting a valid slot or current state', async kind => {
    const { session, store, repo } = fixture(testWorld)
    await session.saveManual(1)
    const original = await repo.read('manual', 1)
    const bad = structuredClone(original) as any
    if (kind === 'version') bad.version = 999
    if (kind === 'content') bad.contentId = 'other'
    if (kind === 'location') bad.snapshot.world.locationId = 'missing'
    if (kind === 'date') bad.snapshot.world.time.day = 40
    if (kind === 'relationship') bad.snapshot.world.relationships['DEV-CHAR'] = 'not a number'
    if (kind === 'flag') delete bad.snapshot.world.flags['DEV-FLAG']
    if (kind === 'active') bad.snapshot.eventProgress.activeId = 'mid-dialogue'
    if (kind === 'history') bad.snapshot.eventProgress.history.missing = { count: 1, lastDay: '2000-01-01', lastVisitId: 1 }
    if (kind === 'visit') bad.snapshot.eventProgress.visit.id = 2
    if (kind === 'lock') bad.snapshot.eventProgress.visit.exclusive = true
    const before = store.getState()
    await expect(session.importManual(1, JSON.stringify(bad))).rejects.toThrow()
    expect(await repo.read('manual', 1)).toEqual(original)
    expect(store.getState()).toBe(before)
  })

  it('does not coerce unsupported versions or accept malformed JSON/oversized input', async () => {
    const { session, store } = fixture(testWorld)
    expect(() => readSaveDocument({ version: 2 }, 'test-content-v1', store.validate)).toThrow('phiên bản')
    await expect(session.importManual(1, '{broken')).rejects.toThrow()
    await expect(session.importManual(1, 'x'.repeat(2_000_001))).rejects.toThrow('2 MB')
  })
})
