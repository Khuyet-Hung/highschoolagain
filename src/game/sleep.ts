export type WakeZone = 'green' | 'yellow' | 'orange' | 'red'
export interface WakeResult { readonly zone: WakeZone; readonly delayMinutes: number; readonly position: number }
export interface WakeBand { readonly zone: WakeZone; readonly start: number; readonly end: number; readonly delayMinutes: number }

// Initial balance: 8 hours gives a 24% target; <= 4 hours still leaves 8%.
export function wakeBands(sleepMinutes: number): readonly WakeBand[] {
  if (!Number.isSafeInteger(sleepMinutes) || sleepMinutes <= 0) throw new Error('Thời lượng ngủ không hợp lệ.')
  const width = 0.08 + Math.min(1, Math.max(0, (sleepMinutes - 240) / 240)) * 0.16
  const left = 0.5 - width / 2, right = 0.5 + width / 2
  return [
    { zone: 'red', start: 0, end: left - 0.2, delayMinutes: 60 },
    { zone: 'orange', start: left - 0.2, end: left - 0.1, delayMinutes: 30 },
    { zone: 'yellow', start: left - 0.1, end: left, delayMinutes: 15 },
    { zone: 'green', start: left, end: right, delayMinutes: 0 },
    { zone: 'yellow', start: right, end: right + 0.1, delayMinutes: 15 },
    { zone: 'orange', start: right + 0.1, end: right + 0.2, delayMinutes: 30 },
    { zone: 'red', start: right + 0.2, end: 1, delayMinutes: 60 },
  ]
}

export function wakeResult(sleepMinutes: number, position: number): WakeResult {
  if (!Number.isFinite(position) || position < 0 || position > 1) throw new Error('Vị trí vạch không hợp lệ.')
  const bands = wakeBands(sleepMinutes)
  // Boundary ties favor the better result, including both edges of green.
  const band = bands.filter(band => position >= band.start && position <= band.end)
    .sort((a, b) => a.delayMinutes - b.delayMinutes)[0]
  return Object.freeze({ position, zone: band.zone, delayMinutes: band.delayMinutes })
}

export const WAKE_TRAVERSE_MS = 1400
export function wakePosition(elapsedMs: number): number {
  // Wrap after each clockwise revolution instead of reversing direction.
  return Math.max(0, elapsedMs) / WAKE_TRAVERSE_MS % 1
}
