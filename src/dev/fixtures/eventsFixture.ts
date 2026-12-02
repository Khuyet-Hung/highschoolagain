import type { EventDefinition } from '../../game/events'
import type { GameSetup } from '../../game/gameStore'

// Independent fixture. None of these entries configures the actual story events.
const night = { start: 22 * 60, end: 2 * 60 }
export const testEvents: readonly EventDefinition[] = [
  { id: 'DEV-EVT-FIRST', locationId: 'DEV-LOC-A', priority: 10, repeat: 'once', combination: 'chainable', missPolicy: 'required', window: night },
  { id: 'DEV-EVT-SOLO-A', locationId: 'DEV-LOC-A', priority: 20, repeat: 'once', combination: 'exclusive', missPolicy: 'wait', window: night, requires: { flags: { 'DEV-FLAG': true } } },
  { id: 'DEV-EVT-NEXT', locationId: 'DEV-LOC-A', priority: 30, repeat: 'once', combination: 'chainable', missPolicy: 'required', window: night,
    requires: { completedEvents: ['DEV-EVT-FIRST'], flags: { 'DEV-FLAG': true }, relationships: { 'DEV-CHAR': { min: 1 } } } },
  { id: 'DEV-EVT-VISIT', locationId: 'DEV-LOC-A', priority: 40, repeat: 'per-visit', combination: 'chainable', missPolicy: 'wait', window: night },
  { id: 'DEV-EVT-DAILY', locationId: 'DEV-LOC-A', priority: 50, repeat: 'daily', combination: 'chainable', missPolicy: 'wait', window: night },
  { id: 'DEV-EVT-SOLO-B', locationId: 'DEV-LOC-B', priority: 10, repeat: 'per-visit', combination: 'exclusive', missPolicy: 'wait' },
  { id: 'DEV-EVT-BLOCKED', locationId: 'DEV-LOC-B', priority: 20, repeat: 'per-visit', combination: 'chainable', missPolicy: 'wait' },
]

export const eventTestWorld: GameSetup = {
  locationIds: ['DEV-LOC-A', 'DEV-LOC-B'],
  initial: {
    time: { year: 2000, month: 1, day: 7, minuteOfDay: 21 * 60 + 55 },
    locationId: 'DEV-LOC-A', relationships: { 'DEV-CHAR': 0 }, flags: { 'DEV-FLAG': false },
  },
  events: testEvents,
}
