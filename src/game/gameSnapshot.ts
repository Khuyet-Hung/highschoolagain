import { calendarDate } from './gameTime'
import { dayKey, freezeEventProgress } from './events'
import type { EventProgress } from './events'
import type { GameSetup, WorldState } from './gameStore'

export interface GameSnapshot { readonly world: WorldState; readonly eventProgress: EventProgress }

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Dữ liệu lưu phải là một đối tượng.')
  return value as Record<string, unknown>
}
function positive(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) throw new Error('Chỉ số tiến trình không hợp lệ.')
  return value
}

// Validate untrusted file/IndexedDB data and reconstruct only supported fields.
export function validateSnapshot(input: unknown, setup: GameSetup): GameSnapshot {
  const root = object(input), world = object(root.world), time = object(world.time)
  const gameTime = { year: time.year as number, month: time.month as number, day: time.day as number, minuteOfDay: time.minuteOfDay as number }
  calendarDate(gameTime)
  if (typeof world.locationId !== 'string' || !setup.locationIds.includes(world.locationId)) throw new Error('Địa điểm trong bản lưu không tồn tại.')
  const visitId = positive(world.visitId)
  const rel = object(world.relationships), flags = object(world.flags)
  function sameKeys(value: Record<string, unknown>, template: object) {
    if (Object.keys(value).length !== Object.keys(template).length || Object.keys(template).some(key => !Object.hasOwn(value, key))) throw new Error('Danh sách quan hệ/cờ không khớp nội dung game.')
  }
  sameKeys(rel, setup.initial.relationships)
  sameKeys(flags, setup.initial.flags)
  for (const value of Object.values(rel)) if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('Điểm quan hệ trong bản lưu không hợp lệ.')
  for (const value of Object.values(flags)) if (typeof value !== 'boolean') throw new Error('Cờ trong bản lưu không hợp lệ.')
  const progress = object(root.eventProgress), visit = object(progress.visit), history = object(progress.history)
  if (progress.activeId !== null) throw new Error('Không hỗ trợ bản lưu giữa hội thoại.')
  if (visit.id !== visitId || typeof visit.played !== 'number' || !Number.isSafeInteger(visit.played) || visit.played < 0 || typeof visit.exclusive !== 'boolean') throw new Error('Trạng thái lần đến không hợp lệ.')
  const entries: Record<string, { count: number; lastDay: string; lastVisitId: number }> = {}
  let completedHere = 0
  let exclusiveHere = false
  for (const [id, raw] of Object.entries(history)) {
    const definition = setup.events?.find(event => event.id === id)
    if (!definition) throw new Error(`Sự kiện trong bản lưu không tồn tại: ${id}`)
    const entry = object(raw), count = positive(entry.count), lastVisitId = positive(entry.lastVisitId)
    if (typeof entry.lastDay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.lastDay)) throw new Error('Ngày hoàn thành sự kiện không hợp lệ.')
    const [year, month, day] = entry.lastDay.split('-').map(Number)
    calendarDate({ year, month, day, minuteOfDay: 0 })
    if (entry.lastDay > dayKey(gameTime) || lastVisitId > visitId || (definition.repeat === 'once' && count !== 1)) throw new Error('Lịch sử sự kiện vượt tiến trình bản lưu.')
    if (lastVisitId === visitId) {
      if (definition.locationId !== world.locationId) throw new Error('Sự kiện không thuộc địa điểm của lần đến.')
      completedHere++
      exclusiveHere ||= definition.combination === 'exclusive'
    }
    entries[id] = { count, lastVisitId, lastDay: entry.lastDay }
  }
  if ((visit.played === 0) !== (completedHere === 0) || visit.played < completedHere || visit.exclusive !== exclusiveHere || (visit.exclusive && visit.played !== 1)) throw new Error('Khóa sự kiện của lần đến không khớp lịch sử.')
  return Object.freeze({
    world: Object.freeze({ time: Object.freeze(gameTime), locationId: world.locationId, visitId, relationships: Object.freeze({ ...rel }) as Record<string, number>, flags: Object.freeze({ ...flags }) as Record<string, boolean> }),
    eventProgress: freezeEventProgress({ activeId: null, history: entries, visit: { id: visitId, played: visit.played, exclusive: visit.exclusive } }),
  })
}
