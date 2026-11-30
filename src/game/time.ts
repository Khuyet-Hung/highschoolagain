export interface GameTime {
  readonly year: number
  readonly month: number
  readonly day: number
  readonly minuteOfDay: number
}

// Calendar arithmetic uses UTC as a calculation tool, never the host time zone.
export function calendarDate(time: GameTime): Date {
  if (![time.year, time.month, time.day, time.minuteOfDay].every(Number.isSafeInteger)
    || time.year < 1 || time.year > 9999 || time.month < 1 || time.month > 12
    || time.day < 1 || time.day > 31 || time.minuteOfDay < 0 || time.minuteOfDay >= 1440) {
    throw new Error('Ngày giờ game không hợp lệ.')
  }
  const date = new Date(0)
  date.setUTCFullYear(time.year, time.month - 1, time.day)
  date.setUTCHours(0, time.minuteOfDay, 0, 0)
  if (date.getUTCFullYear() !== time.year || date.getUTCMonth() + 1 !== time.month || date.getUTCDate() !== time.day) {
    throw new Error('Ngày không tồn tại trên lịch.')
  }
  return date
}

export function addMinutes(time: GameTime, durationMinutes: number): GameTime {
  if (!Number.isSafeInteger(durationMinutes) || durationMinutes < 0) throw new Error('Thời lượng phải là số phút nguyên không âm.')
  const date = calendarDate(time)
  const timestamp = date.getTime() + durationMinutes * 60_000
  if (!Number.isSafeInteger(timestamp)) throw new Error('Thời lượng vượt giới hạn lịch.')
  const next = new Date(timestamp)
  const result = { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1, day: next.getUTCDate(), minuteOfDay: next.getUTCHours() * 60 + next.getUTCMinutes() }
  calendarDate(result)
  return result
}

export function formatGameTime(time: GameTime): string {
  const date = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' }).format(calendarDate(time))
  return `${date} · ${String(Math.floor(time.minuteOfDay / 60)).padStart(2, '0')}:${String(time.minuteOfDay % 60).padStart(2, '0')}`
}
