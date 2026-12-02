import type { TravelCatalog } from './worldActions'

// Screen coordinates on the approved map; contextual houses are not destinations.
export const locations = [
  { id: 'home', name: 'Nhà Hưng', x: 18, y: 32 },
  { id: 'grocery', name: 'Tiệm tạp hóa', x: 22, y: 63 },
  { id: 'net', name: 'Tiệm net', x: 44, y: 35 },
  { id: 'school', name: 'Trường', x: 78, y: 27 },
  { id: 'beach', name: 'Bãi biển', x: 75, y: 78 },
] as const
export type LocationId = typeof locations[number]['id']

// Approved bidirectional connections, in minutes. Passing a landmark does not
// count as entering it; only the final destination is applied to the world.
const connections: readonly (readonly [LocationId, LocationId, number])[] = [
  ['home', 'grocery', 5], ['home', 'net', 5],
  ['net', 'school', 10], ['school', 'beach', 5],
]
function duration(from: LocationId, to: LocationId, visited: readonly LocationId[] = []): number {
  if (from === to) return 0
  for (const [a, b, minutes] of connections) {
    const next = a === from ? b : b === from ? a : null
    if (!next || visited.includes(next)) continue
    const remainder = duration(next, to, [...visited, from])
    if (Number.isFinite(remainder)) return minutes + remainder
  }
  return Infinity
}
export const locationTravel: TravelCatalog = {
  vehicles: [],
  routes: locations.flatMap(from => locations.filter(to => to.id !== from.id).map(to => ({
    id: `${from.id}-${to.id}`, name: `${from.name} → ${to.name}`,
    from: from.id, to: to.id, durationMinutes: duration(from.id, to.id), vehicleIds: [],
  }))),
}
