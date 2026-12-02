import { calendarDate } from './gameTime'
import type { GameTime } from './gameTime'
import type { WorldState } from './gameStore'

export interface EventDefinition {
  readonly id: string
  readonly locationId: string
  readonly priority: number
  readonly repeat: 'once' | 'daily' | 'per-visit'
  readonly combination: 'chainable' | 'exclusive'
  readonly missPolicy: 'missable' | 'wait' | 'required'
  readonly window?: { readonly start: number; readonly end: number }
  readonly weekdays?: readonly number[] // 0 = Sunday. Uses the start date of an overnight window.
  readonly startsOn?: string // YYYY-MM-DD, inclusive
  readonly endsBefore?: string // YYYY-MM-DD, exclusive; only missable events may expire.
  readonly requires?: {
    readonly flags?: Readonly<Record<string, boolean>>
    readonly relationships?: Readonly<Record<string, { readonly min?: number; readonly max?: number }>>
    readonly completedEvents?: readonly string[]
  }
}

export interface EventHistory {
  readonly count: number
  readonly lastDay: string // Actual calendar day, not the overnight window's start date.
  readonly lastVisitId: number
}

export interface EventProgress {
  readonly activeId: string | null
  readonly history: Readonly<Record<string, EventHistory>>
  readonly visit: { readonly id: number; readonly played: number; readonly exclusive: boolean }
}

export function dayKey(time: GameTime): string {
  return `${String(time.year).padStart(4, '0')}-${String(time.month).padStart(2, '0')}-${String(time.day).padStart(2, '0')}`
}

function dateKey(date: Date): string {
  return dayKey({ year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate(), minuteOfDay: 0 })
}

export function matchesSchedule(event: EventDefinition, time: GameTime): boolean {
  const date = calendarDate(time)
  if (event.window) {
    const { start, end } = event.window
    const minute = time.minuteOfDay
    if (start < end) {
      if (minute < start || minute >= end) return false
    } else {
      if (minute < start && minute >= end) return false
      if (minute < end) date.setUTCDate(date.getUTCDate() - 1)
    }
  }
  const anchor = dateKey(date)
  return (!event.startsOn || anchor >= event.startsOn)
    && (!event.endsBefore || anchor < event.endsBefore)
    && (!event.weekdays || event.weekdays.includes(date.getUTCDay()))
}

export function freshEventProgress(visitId: number): EventProgress {
  return freezeEventProgress({ activeId: null, history: {}, visit: { id: visitId, played: 0, exclusive: false } })
}

export function freezeEventProgress(progress: EventProgress): EventProgress {
  const history = Object.fromEntries(Object.entries(progress.history).map(([id, entry]) => [id, Object.freeze({ ...entry })]))
  return Object.freeze({ ...progress, history: Object.freeze(history), visit: Object.freeze({ ...progress.visit }) })
}

export function selectEvent(events: readonly EventDefinition[], world: WorldState, progress: EventProgress): EventProgress {
  if (progress.activeId) return progress
  const visit = progress.visit.id === world.visitId ? progress.visit : { id: world.visitId, played: 0, exclusive: false }
  let activeId: string | null = null
  if (!visit.exclusive) {
    for (const event of [...events].sort((a, b) => a.priority - b.priority)) {
      if (event.locationId !== world.locationId || !matchesSchedule(event, world.time)) continue
      if (event.combination === 'exclusive' && visit.played > 0) continue
      const previous = Object.hasOwn(progress.history, event.id) ? progress.history[event.id] : undefined
      if (previous && (event.repeat === 'once'
        || (event.repeat === 'daily' && previous.lastDay === dayKey(world.time))
        || (event.repeat === 'per-visit' && previous.lastVisitId === world.visitId))) continue
      const required = event.requires
      if (Object.entries(required?.flags ?? {}).some(([id, value]) => world.flags[id] !== value)) continue
      if (Object.entries(required?.relationships ?? {}).some(([id, range]) => !Object.hasOwn(world.relationships, id)
        || (range.min !== undefined && world.relationships[id] < range.min)
        || (range.max !== undefined && world.relationships[id] > range.max))) continue
      if (required?.completedEvents?.some(id => !Object.hasOwn(progress.history, id))) continue
      activeId = event.id
      break
    }
  }
  return freezeEventProgress({ ...progress, visit, activeId })
}

export function recordEventCompletion(event: EventDefinition, world: WorldState, progress: EventProgress): EventProgress {
  if (progress.activeId !== event.id) throw new Error(`Sự kiện không đang chạy: ${event.id}`)
  return freezeEventProgress({
    activeId: null,
    history: { ...progress.history, [event.id]: { count: (Object.hasOwn(progress.history, event.id) ? progress.history[event.id].count : 0) + 1, lastDay: dayKey(world.time), lastVisitId: world.visitId } },
    visit: { id: world.visitId, played: progress.visit.played + 1, exclusive: event.combination === 'exclusive' },
  })
}

interface Registry {
  locationIds: readonly string[]
  relationships: Readonly<Record<string, number>>
  flags: Readonly<Record<string, boolean>>
}

export function validateEvents(events: readonly EventDefinition[], registry: Registry): string[] {
  const errors: string[] = []
  const ids = new Set<string>()
  const priorities = new Map<string, string[]>()
  function validDate(value: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
    const [year, month, day] = value.split('-').map(Number)
    try { calendarDate({ year, month, day, minuteOfDay: 0 }); return true } catch { return false }
  }
  for (const event of events) {
    const fail = (reason: string) => errors.push(`${event.locationId} / ${event.id}: ${reason}`)
    if (!event.id?.trim() || ['__proto__', 'constructor', 'prototype'].includes(event.id) || ids.has(event.id)) fail('mã sự kiện rỗng, không hợp lệ hoặc bị trùng')
    ids.add(event.id)
    if (!registry.locationIds.includes(event.locationId)) fail('địa điểm không tồn tại')
    if (!Number.isSafeInteger(event.priority)) fail('độ ưu tiên phải là số nguyên')
    const key = JSON.stringify([event.locationId, event.priority])
    priorities.set(key, [...(priorities.get(key) ?? []), event.id])
    if (!['once', 'daily', 'per-visit'].includes(event.repeat)) fail('kiểu lặp không hợp lệ')
    if (!['chainable', 'exclusive'].includes(event.combination)) fail('quy tắc kết hợp không hợp lệ')
    if (!['missable', 'wait', 'required'].includes(event.missPolicy)) fail('chính sách thời hạn không hợp lệ')
    if (event.window && (![event.window.start, event.window.end].every(n => Number.isInteger(n) && n >= 0 && n < 1440) || event.window.start === event.window.end)) fail('khung giờ không hợp lệ; bỏ window nếu mở cả ngày')
    if (event.weekdays && (!event.weekdays.length || event.weekdays.some(n => !Number.isInteger(n) || n < 0 || n > 6))) fail('thứ trong tuần không hợp lệ')
    if (event.startsOn !== undefined && !validDate(event.startsOn)) fail('ngày bắt đầu không hợp lệ')
    if (event.endsBefore !== undefined && (!validDate(event.endsBefore) || event.missPolicy !== 'missable')) fail('chỉ sự kiện có thể bỏ lỡ được có ngày hết hạn')
    if (event.startsOn && event.endsBefore && event.startsOn >= event.endsBefore) fail('ngày hết hạn phải sau ngày bắt đầu')
    for (const [id, value] of Object.entries(event.requires?.flags ?? {})) {
      if (!Object.hasOwn(registry.flags, id) || typeof value !== 'boolean') fail(`điều kiện cờ không hợp lệ: ${id}`)
    }
    for (const [id, range] of Object.entries(event.requires?.relationships ?? {})) {
      if (!Object.hasOwn(registry.relationships, id) || (!Object.hasOwn(range, 'min') && !Object.hasOwn(range, 'max'))
        || (range.min !== undefined && !Number.isFinite(range.min)) || (range.max !== undefined && !Number.isFinite(range.max))
        || (range.min !== undefined && range.max !== undefined && range.min > range.max)) fail(`điều kiện quan hệ không hợp lệ: ${id}`)
    }
  }
  for (const [key, group] of priorities) {
    if (group.length > 1) {
      const [location, priority] = JSON.parse(key)
      errors.push(`${location}: trùng độ ưu tiên ${priority}: ${group.join(', ')}`)
    }
  }
  for (const event of events) {
    for (const id of event.requires?.completedEvents ?? []) {
      if (!ids.has(id) || id === event.id) errors.push(`${event.id}: sự kiện tiên quyết không hợp lệ: ${id}`)
    }
  }
  return errors
}
