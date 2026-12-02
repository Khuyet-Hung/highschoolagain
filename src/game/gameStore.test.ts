import { describe, expect, it, vi } from 'vitest'
import { createGameStore } from './gameStore'
import type { ActionResult } from './gameStore'
import { testWorld } from '../dev/fixtures/worldFixture'
import { addMinutes, calendarDate, formatGameTime } from './gameTime'

describe('game calendar', () => {
  it.each([
    [{ year: 2000, month: 1, day: 1, minuteOfDay: 1435 }, 5, { year: 2000, month: 1, day: 2, minuteOfDay: 0 }],
    [{ year: 2000, month: 2, day: 28, minuteOfDay: 1439 }, 1, { year: 2000, month: 2, day: 29, minuteOfDay: 0 }],
    [{ year: 1900, month: 2, day: 28, minuteOfDay: 1439 }, 1, { year: 1900, month: 3, day: 1, minuteOfDay: 0 }],
    [{ year: 2000, month: 12, day: 31, minuteOfDay: 1439 }, 1, { year: 2001, month: 1, day: 1, minuteOfDay: 0 }],
    [{ year: 2000, month: 1, day: 1, minuteOfDay: 1435 }, 2880, { year: 2000, month: 1, day: 3, minuteOfDay: 1435 }],
  ])('advances across calendar boundaries: %o + %i', (time, minutes, expected) => {
    expect(addMinutes(time, minutes)).toEqual(expected)
  })

  it('formats the game date independently of host time, including years below 100', () => {
    expect(calendarDate({ year: 1, month: 1, day: 1, minuteOfDay: 0 }).getUTCFullYear()).toBe(1)
    expect(formatGameTime(testWorld.initial.time)).toContain('01/01/2000')
    expect(formatGameTime(testWorld.initial.time)).toContain('23:55')
    expect(formatGameTime(addMinutes(testWorld.initial.time, 5))).toContain('Chủ Nhật')
  })

  it.each([-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER])('rejects invalid durations %s', minutes => {
    expect(() => addMinutes(testWorld.initial.time, minutes)).toThrow()
  })

  it('rejects impossible dates, invalid minutes and overflow', () => {
    expect(() => calendarDate({ year: 2025, month: 2, day: 29, minuteOfDay: 0 })).toThrow()
    expect(() => calendarDate({ ...testWorld.initial.time, minuteOfDay: 1440 })).toThrow()
    expect(() => addMinutes({ year: 9999, month: 12, day: 31, minuteOfDay: 1439 }, 1)).toThrow()
  })
})

describe('Zustand game store', () => {
  it('publishes all action results atomically after completion', () => {
    const store = createGameStore(testWorld)
    const listener = vi.fn()
    store.subscribe(listener)
    const before = store.getState().world
    store.getState().applyResult({ durationMinutes: 15, destinationId: 'DEV-LOC-B', relationshipDeltas: { 'DEV-CHAR': 2 }, flagChanges: { 'DEV-FLAG': true } })
    const after = store.getState().world
    expect(listener).toHaveBeenCalledTimes(1)
    expect(listener.mock.calls[0][0].world).toBe(after)
    expect(after).toEqual({ time: { year: 2000, month: 1, day: 2, minuteOfDay: 10 }, locationId: 'DEV-LOC-B', visitId: 2, relationships: { 'DEV-CHAR': 2 }, flags: { 'DEV-FLAG': true } })
    expect(before).toEqual({ ...testWorld.initial, visitId: 1 })
  })

  it('keeps the visit through time advancement and same-location rechecks', () => {
    const store = createGameStore(testWorld)
    store.getState().applyResult({ durationMinutes: 1440 })
    store.getState().applyResult({ durationMinutes: 0, destinationId: 'DEV-LOC-A' })
    expect(store.getState().world.visitId).toBe(1)
    store.getState().applyResult({ durationMinutes: 15, destinationId: 'DEV-LOC-B' })
    store.getState().applyResult({ durationMinutes: 15, destinationId: 'DEV-LOC-A' })
    expect(store.getState().world.visitId).toBe(3)
  })

  it('applies zero-duration results without advancing time or clamping unspecified relationship ranges', () => {
    const store = createGameStore(testWorld)
    store.getState().applyResult({ durationMinutes: 0, relationshipDeltas: { 'DEV-CHAR': -123 }, flagChanges: { 'DEV-FLAG': true } })
    expect(store.getState().world.time).toEqual(testWorld.initial.time)
    expect(store.getState().world.relationships['DEV-CHAR']).toBe(-123)
  })

  it.each<ActionResult>([
    { durationMinutes: -1 },
    { durationMinutes: 10, destinationId: 'missing' },
    { durationMinutes: 10, relationshipDeltas: { 'DEV-CHAR': 1, missing: 2 } },
    { durationMinutes: 10, relationshipDeltas: { 'DEV-CHAR': Infinity } },
    { durationMinutes: 10, relationshipDeltas: { 'DEV-CHAR': 2 }, flagChanges: { missing: true } },
  ])('rejects invalid action results without partial changes: %o', result => {
    const store = createGameStore(testWorld)
    const before = store.getState()
    const listener = vi.fn()
    store.subscribe(listener)
    expect(() => store.getState().applyResult(result)).toThrow()
    expect(store.getState()).toBe(before)
    expect(listener).not.toHaveBeenCalled()
  })

  it('copies initial data and resets independently for each store', () => {
    const setup = structuredClone(testWorld)
    const first = createGameStore(setup)
    const second = createGameStore(setup)
    // Mutate the caller's input after initialization.
    Object.assign(setup.initial.time, { year: 2026 })
    Object.assign(setup.initial.relationships, { 'DEV-CHAR': 999 })
    first.getState().applyResult({ durationMinutes: 5, relationshipDeltas: { 'DEV-CHAR': 1 } })
    expect(second.getState().world).toEqual({ ...testWorld.initial, visitId: 1 })
    first.getState().reset()
    expect(first.getState().world).toEqual(second.getState().world)
    expect(Object.isFrozen(first.getState().world)).toBe(true)
    expect(Object.isFrozen(first.getState().world.relationships)).toBe(true)
    expect('setState' in first).toBe(false)
  })

  it('requires real initial values and registered, unique identifiers', () => {
    expect(() => createGameStore({ ...testWorld, locationIds: [] })).toThrow()
    expect(() => createGameStore({ ...testWorld, locationIds: ['DEV-LOC-A', 'DEV-LOC-A'] })).toThrow()
    expect(() => createGameStore({ ...testWorld, initial: { ...testWorld.initial, locationId: 'missing' } })).toThrow()
    expect(() => createGameStore({ ...testWorld, initial: { ...testWorld.initial, relationships: { bad: NaN } } })).toThrow()
    expect(() => createGameStore({ ...testWorld, initial: { ...testWorld.initial, flags: { constructor: false } } })).toThrow()
  })
})
