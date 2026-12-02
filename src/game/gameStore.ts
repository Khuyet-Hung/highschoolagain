import { createStore } from 'zustand/vanilla'
import type { StoreApi } from 'zustand/vanilla'
import { addMinutes, calendarDate } from './gameTime'
import type { GameTime } from './gameTime'
import { freezeEventProgress, freshEventProgress, recordEventCompletion, selectEvent, validateEvents } from './events'
import type { EventDefinition, EventProgress } from './events'
import { validateSnapshot } from './gameSnapshot'
import type { GameSnapshot } from './gameSnapshot'

export interface WorldState {
  readonly time: GameTime
  readonly locationId: string
  readonly visitId: number
  readonly relationships: Readonly<Record<string, number>>
  readonly flags: Readonly<Record<string, boolean>>
}

export interface GameSetup {
  readonly locationIds: readonly string[]
  readonly initial: Omit<WorldState, 'visitId'>
  readonly events?: readonly EventDefinition[]
}

// Only call when an action/scene has finished. No running-action state is stored here.
export interface ActionResult {
  readonly durationMinutes: number
  readonly destinationId?: string
  readonly relationshipDeltas?: Readonly<Record<string, number>>
  readonly flagChanges?: Readonly<Record<string, boolean>>
}

export interface GameState {
  readonly world: WorldState
  readonly eventProgress: EventProgress
  readonly applyResult: (result: ActionResult) => void
  readonly completeEvent: (id: string, outcome?: Pick<ActionResult, 'relationshipDeltas' | 'flagChanges'>) => void
  readonly checkEvents: () => void
  readonly reset: () => void
}

// Consumers use actions rather than bypassing validation with Zustand.setState.
export type EventOutcome = Pick<ActionResult, 'relationshipDeltas' | 'flagChanges'>
export type GameStore = Pick<StoreApi<GameState>, 'getState' | 'getInitialState' | 'subscribe'> & {
  checkpoint: () => GameSnapshot
  planResult: (result: ActionResult) => GameSnapshot
  planCompletion: (id: string, outcome?: EventOutcome) => GameSnapshot
  validate: (input: unknown) => GameSnapshot
  willOpenEvent: (snapshot: GameSnapshot) => boolean
  restore: (input: unknown) => void
}

function validId(id: string) {
  if (typeof id !== 'string' || !id.trim() || ['__proto__', 'prototype', 'constructor'].includes(id)) throw new Error(`Mã dữ liệu không hợp lệ: ${id}`)
}

function freezeWorld(world: WorldState): WorldState {
  return Object.freeze({
    ...world,
    time: Object.freeze({ ...world.time }),
    relationships: Object.freeze({ ...world.relationships }),
    flags: Object.freeze({ ...world.flags }),
  })
}

function applyWorldResult(current: WorldState, result: ActionResult, locations: ReadonlySet<string>): WorldState {
  const time = addMinutes(current.time, result.durationMinutes)
  const locationId = result.destinationId ?? current.locationId
  if (!locations.has(locationId)) throw new Error(`Địa điểm không tồn tại: ${locationId}`)
  const visitId = current.visitId + (locationId !== current.locationId ? 1 : 0)
  if (!Number.isSafeInteger(visitId)) throw new Error('Mã lần đến vượt giới hạn.')
  const relationships = { ...current.relationships }
  const flags = { ...current.flags }
  for (const [id, delta] of Object.entries(result.relationshipDeltas ?? {})) {
    if (!Object.hasOwn(relationships, id) || !Number.isFinite(delta) || !Number.isFinite(relationships[id] + delta)) throw new Error(`Thay đổi quan hệ không hợp lệ: ${id}`)
    relationships[id] += delta
  }
  for (const [id, value] of Object.entries(result.flagChanges ?? {})) {
    if (!Object.hasOwn(flags, id) || typeof value !== 'boolean') throw new Error(`Thay đổi cờ không hợp lệ: ${id}`)
    flags[id] = value
  }
  return freezeWorld({ time, locationId, visitId, relationships, flags })
}

export function createGameStore(setup: GameSetup): GameStore {
  setup = structuredClone(setup)
  const locations = new Set(setup.locationIds)
  if (!locations.size || locations.size !== setup.locationIds.length) throw new Error('Danh sách địa điểm phải có mã riêng biệt và không rỗng.')
  for (const id of locations) validId(id)
  if (!locations.has(setup.initial.locationId)) throw new Error('Địa điểm khởi đầu không tồn tại.')
  calendarDate(setup.initial.time)
  for (const [id, value] of Object.entries(setup.initial.relationships)) {
    validId(id)
    if (!Number.isFinite(value)) throw new Error(`Giá trị quan hệ không hợp lệ: ${id}`)
  }
  for (const [id, value] of Object.entries(setup.initial.flags)) {
    validId(id)
    if (typeof value !== 'boolean') throw new Error(`Cờ không hợp lệ: ${id}`)
  }
  // Copy the supplied setup: callers cannot mutate the store or its reset baseline.
  const initial = freezeWorld({ ...setup.initial, visitId: 1 })
  const events = structuredClone(setup.events ?? [])
  const errors = validateEvents(events, { locationIds: [...locations], relationships: initial.relationships, flags: initial.flags })
  if (errors.length) throw new Error(errors.join('\n'))
  const initialProgress = () => selectEvent(events, initial, freshEventProgress(initial.visitId))
  const store = createStore<GameState>()(set => ({
    world: freezeWorld(initial),
    eventProgress: initialProgress(),
    applyResult: result => set(state => {
      if (state.eventProgress.activeId) throw new Error('Phải hoàn thành sự kiện đang chạy trước hành động mới.')
      const world = applyWorldResult(state.world, result, locations)
      // A single update: subscribers see arrival time, location and results together.
      return { world, eventProgress: selectEvent(events, world, state.eventProgress) }
    }),
    completeEvent: (id, outcome = {}) => set(state => {
      const event = events.find(event => event.id === id)
      if (!event || state.eventProgress.activeId !== id) throw new Error(`Sự kiện không đang chạy: ${id}`)
      const world = applyWorldResult(state.world, { durationMinutes: 0, relationshipDeltas: outcome.relationshipDeltas, flagChanges: outcome.flagChanges }, locations)
      const completed = recordEventCompletion(event, world, state.eventProgress)
      return { world, eventProgress: selectEvent(events, world, completed) }
    }),
    checkEvents: () => set(state => ({ eventProgress: selectEvent(events, state.world, state.eventProgress) })),
    reset: () => set({ world: freezeWorld(initial), eventProgress: initialProgress() }),
  }))
  const checkpoint = (world: WorldState, progress: EventProgress): GameSnapshot => ({ world, eventProgress: freezeEventProgress({ ...progress, activeId: null }) })
  return {
    getState: store.getState, getInitialState: store.getInitialState, subscribe: store.subscribe,
    checkpoint: () => checkpoint(store.getState().world, store.getState().eventProgress),
    validate: input => validateSnapshot(input, setup),
    planResult: result => {
      const state = store.getState()
      if (state.eventProgress.activeId) throw new Error('Phải hoàn thành sự kiện đang chạy trước hành động mới.')
      const world = applyWorldResult(state.world, result, locations)
      return checkpoint(world, selectEvent(events, world, state.eventProgress))
    },
    planCompletion: (id, outcome = {}) => {
      const state = store.getState(), event = events.find(event => event.id === id)
      if (!event || state.eventProgress.activeId !== id) throw new Error(`Sự kiện không đang chạy: ${id}`)
      const world = applyWorldResult(state.world, { durationMinutes: 0, relationshipDeltas: outcome.relationshipDeltas, flagChanges: outcome.flagChanges }, locations)
      return checkpoint(world, recordEventCompletion(event, world, state.eventProgress))
    },
    willOpenEvent: snapshot => !!selectEvent(events, snapshot.world, snapshot.eventProgress).activeId,
    restore: input => {
      const snapshot = validateSnapshot(input, setup)
      store.setState({ world: snapshot.world, eventProgress: selectEvent(events, snapshot.world, snapshot.eventProgress) })
    },
  }
}
