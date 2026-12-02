import { describe, expect, it, vi } from 'vitest'
import { createGameStore } from './gameStore'
import type { GameSetup } from './gameStore'
import { matchesSchedule, validateEvents } from './events'
import type { EventDefinition } from './events'
import { eventTestWorld } from '../dev/fixtures/eventsFixture'

const base: EventDefinition = { id: 'first', locationId: 'A', priority: 10, repeat: 'once', combination: 'chainable', missPolicy: 'wait' }
function setup(events: readonly EventDefinition[], minuteOfDay = 22 * 60): GameSetup {
  return { locationIds: ['A', 'B'], initial: { time: { year: 2000, month: 1, day: 7, minuteOfDay }, locationId: 'A', relationships: { person: 0 }, flags: { gate: false } }, events }
}
function event(patch: Partial<EventDefinition>): EventDefinition { return { ...base, ...patch } }

describe('event schedule boundaries', () => {
  it.each([[299, false], [300, true], [719, true], [720, false]])('05:00–12:00 at minute %i', (minuteOfDay, expected) => {
    expect(matchesSchedule(event({ window: { start: 300, end: 720 } }), { year: 2000, month: 1, day: 7, minuteOfDay })).toBe(expected)
  })

  it.each([[7, 1319, false], [7, 1320, true], [8, 60, true], [8, 120, false], [8, 1320, false]])('Friday overnight window: day %i minute %i', (day, minuteOfDay, expected) => {
    const definition = event({ window: { start: 1320, end: 120 }, weekdays: [5], startsOn: '2000-01-07', endsBefore: '2000-01-08', missPolicy: 'missable' })
    expect(matchesSchedule(definition, { year: 2000, month: 1, day, minuteOfDay })).toBe(expected)
  })

  it('expires missable events without marking them complete', () => {
    const store = createGameStore(setup([event({ missPolicy: 'missable', endsBefore: '2000-01-07' })]))
    expect(store.getState().eventProgress.activeId).toBeNull()
    expect(store.getState().eventProgress.history).toEqual({})
  })
})

describe('selection and lifecycle in Zustand', () => {
  it('uses arrival time and never opens a window crossed during the action', () => {
    const store = createGameStore(setup([event({ locationId: 'B', window: { start: 120, end: 240 } })], 23 * 60))
    store.getState().applyResult({ durationMinutes: 8 * 60, destinationId: 'B' })
    expect(store.getState().world.time.minuteOfDay).toBe(7 * 60)
    expect(store.getState().eventProgress.activeId).toBeNull()
  })

  it('chooses lowest priority regardless of catalog order and then chains', () => {
    const store = createGameStore(setup([event({ id: 'later', priority: 30 }), base]))
    expect(store.getState().eventProgress.activeId).toBe('first')
    store.getState().completeEvent('first')
    expect(store.getState().eventProgress.activeId).toBe('later')
    store.getState().completeEvent('later')
    expect(store.getState().eventProgress.activeId).toBeNull()
  })

  it('unlocks a dependency using the just-completed result in one notification', () => {
    const store = createGameStore(setup([base, event({ id: 'dependent', priority: 20, requires: { flags: { gate: true }, relationships: { person: { min: 1, max: 2 } }, completedEvents: ['first'] } })]))
    const listener = vi.fn()
    store.subscribe(listener)
    store.getState().completeEvent('first', { flagChanges: { gate: true }, relationshipDeltas: { person: 1 } })
    expect(listener).toHaveBeenCalledTimes(1)
    const next = listener.mock.calls[0][0]
    expect(next.world.flags.gate).toBe(true)
    expect(next.eventProgress.history.first.count).toBe(1)
    expect(next.eventProgress.activeId).toBe('dependent')
    expect(next.world.time).toEqual(setup([]).initial.time)
  })

  it('skips a deferred exclusive event and still runs later chainable events', () => {
    const store = createGameStore(setup([base,
      event({ id: 'solo', priority: 20, combination: 'exclusive' }),
      event({ id: 'later', priority: 30 }),
    ]))
    store.getState().completeEvent('first')
    expect(store.getState().eventProgress.activeId).toBe('later')
    store.getState().completeEvent('later')
    store.getState().checkEvents()
    expect(store.getState().eventProgress.activeId).toBeNull()
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'B' })
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'A' })
    expect(store.getState().eventProgress.activeId).toBe('solo')
  })

  it('keeps an exclusive lock through time, midnight and rechecks; leaving resets it', () => {
    const store = createGameStore(setup([event({ combination: 'exclusive', repeat: 'per-visit' }), event({ id: 'blocked', priority: 20 })]))
    store.getState().completeEvent('first')
    store.getState().applyResult({ durationMinutes: 1440 })
    store.getState().checkEvents()
    expect(store.getState().eventProgress.activeId).toBeNull()
    expect(store.getState().eventProgress.visit.exclusive).toBe(true)
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'B' })
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'A' })
    expect(store.getState().eventProgress.activeId).toBe('first')
  })

  it.each(['wait', 'required'] as const)('%s events wait for the next window and allow other activities', missPolicy => {
    const store = createGameStore(setup([event({ missPolicy, window: { start: 300, end: 360 } })], 360))
    store.getState().applyResult({ durationMinutes: 23 * 60 })
    expect(store.getState().eventProgress.activeId).toBe('first')
  })

  it('required events only block explicit dependencies, not unrelated content', () => {
    const store = createGameStore(setup([event({ window: { start: 300, end: 360 }, missPolicy: 'required' }),
      event({ id: 'dependent', priority: 20, requires: { completedEvents: ['first'] } }),
      event({ id: 'unrelated', priority: 30 }),
    ]))
    expect(store.getState().eventProgress.activeId).toBe('unrelated')
    store.getState().completeEvent('unrelated')
    expect(store.getState().eventProgress.activeId).toBeNull()
  })

  it('does not guarantee that a deferred exclusive event remains eligible on return', () => {
    const store = createGameStore(setup([base, event({ id: 'solo', priority: 20, combination: 'exclusive', missPolicy: 'missable', endsBefore: '2000-01-08' })]))
    store.getState().completeEvent('first')
    store.getState().applyResult({ durationMinutes: 1440, destinationId: 'B' })
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'A' })
    expect(store.getState().eventProgress.activeId).toBeNull()
  })

  it.each(['once', 'daily', 'per-visit'] as const)('enforces %s repetition across rechecks, days and visits', repeat => {
    const store = createGameStore(setup([event({ repeat })]))
    store.getState().completeEvent('first')
    store.getState().checkEvents()
    expect(store.getState().eventProgress.activeId).toBeNull()
    store.getState().applyResult({ durationMinutes: 1440 })
    expect(store.getState().eventProgress.activeId).toBe(repeat === 'daily' ? 'first' : null)
    if (repeat === 'daily') store.getState().completeEvent('first')
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'B' })
    store.getState().applyResult({ durationMinutes: 5, destinationId: 'A' })
    expect(store.getState().eventProgress.activeId).toBe(repeat === 'per-visit' ? 'first' : null)
  })

  it('counts daily repeats by the actual calendar date within an overnight window', () => {
    const store = createGameStore(setup([event({ repeat: 'daily', window: { start: 1320, end: 120 }, weekdays: [5] })], 1435))
    store.getState().completeEvent('first')
    store.getState().applyResult({ durationMinutes: 5 })
    expect(store.getState().world.time.day).toBe(8)
    expect(store.getState().world.visitId).toBe(1)
    expect(store.getState().eventProgress.activeId).toBe('first')
    store.getState().completeEvent('first')
    expect(store.getState().eventProgress.history.first).toMatchObject({ count: 2, lastDay: '2000-01-08' })
  })

  it('rejects interruptions, wrong completions and invalid outcomes without changing state', () => {
    const store = createGameStore(setup([base]))
    const before = store.getState()
    expect(() => store.getState().applyResult({ durationMinutes: 5 })).toThrow('Phải hoàn thành')
    expect(() => store.getState().completeEvent('wrong')).toThrow()
    expect(() => store.getState().completeEvent('first', { flagChanges: { unknown: true } })).toThrow()
    expect(store.getState()).toBe(before)
    store.getState().completeEvent('first')
    expect(() => store.getState().completeEvent('first')).toThrow()
  })

  it('copies its catalog and resets history, visit lock and active scene', () => {
    const mutable = structuredClone([base])
    const store = createGameStore(setup(mutable))
    Object.assign(mutable[0], { id: 'modified' })
    store.getState().completeEvent('first')
    store.getState().reset()
    expect(store.getState().eventProgress.activeId).toBe('first')
    expect(store.getState().eventProgress.history).toEqual({})
    expect(store.getState().eventProgress.visit.played).toBe(0)
  })

  it('runs the complete DEV fixture as intended', () => {
    const store = createGameStore(eventTestWorld)
    expect(store.getState().eventProgress.activeId).toBeNull()
    store.getState().applyResult({ durationMinutes: 5 })
    expect(store.getState().eventProgress.activeId).toBe('DEV-EVT-FIRST')
    store.getState().completeEvent('DEV-EVT-FIRST', { flagChanges: { 'DEV-FLAG': true }, relationshipDeltas: { 'DEV-CHAR': 1 } })
    for (const id of ['DEV-EVT-NEXT', 'DEV-EVT-VISIT', 'DEV-EVT-DAILY']) {
      expect(store.getState().eventProgress.activeId).toBe(id)
      store.getState().completeEvent(id)
    }
    expect(store.getState().eventProgress.activeId).toBeNull()
  })
})

describe('catalog validation', () => {
  const registry = { locationIds: ['A', 'B'], flags: { gate: false }, relationships: { person: 0 } }
  it('reports every duplicate priority with the location and all conflicting event IDs', () => {
    const errors = validateEvents([base, event({ id: 'second', requires: { flags: { gate: true } } })], registry)
    expect(errors.join('\n')).toContain('A: trùng độ ưu tiên 10: first, second')
    expect(validateEvents([base, event({ id: 'elsewhere', locationId: 'B' })], registry)).toEqual([])
  })
  it.each([
    { repeat: 'invalid' }, { priority: NaN }, { id: 'constructor' }, { locationId: 'missing' },
    { window: { start: 120, end: 120 } }, { weekdays: [] }, { weekdays: [7] },
    { startsOn: '2000-02-30' }, { endsBefore: '2000-01-09' },
    { requires: { flags: { unknown: true } } },
    { requires: { completedEvents: ['missing'] } },
    { requires: { completedEvents: ['first'] } },
    { requires: { relationships: { person: { min: 2, max: 1 } } } },
  ])('rejects invalid definitions: %o', patch => {
    expect(validateEvents([event(patch as Partial<EventDefinition>)], registry).length).toBeGreaterThan(0)
  })
  it('fails store creation before opening invalid events', () => {
    expect(() => createGameStore(setup([base, event({ id: 'second' })]))).toThrow('trùng độ ưu tiên')
  })
})
