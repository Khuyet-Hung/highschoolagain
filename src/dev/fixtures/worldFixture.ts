import type { GameSetup } from '../../game/gameStore'

// Technical fixture only. These values do not set the story's starting date or stats.
export const testWorld: GameSetup = {
  locationIds: ['DEV-LOC-A', 'DEV-LOC-B'],
  initial: {
    time: { year: 2000, month: 1, day: 1, minuteOfDay: 23 * 60 + 55 },
    locationId: 'DEV-LOC-A',
    relationships: { 'DEV-CHAR': 0 },
    flags: { 'DEV-FLAG': false },
  },
}
