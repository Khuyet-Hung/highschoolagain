import type { TravelCatalog } from '../../game/worldActions'

// Demonstration distances/speeds only; not the story's official map or transport.
export const testTravel: TravelCatalog = {
  vehicles: [
    { id: 'DEV-BIKE', name: 'Xe đạp thử', speedKmh: 12 },
    { id: 'DEV-WALK', name: 'Đi bộ thử', speedKmh: 4 },
  ],
  routes: [
    { id: 'DEV-A-B', name: 'Tuyến thử A → B', from: 'DEV-LOC-A', to: 'DEV-LOC-B', distanceKm: 3, vehicleIds: ['DEV-BIKE', 'DEV-WALK'] },
    { id: 'DEV-B-A', name: 'Tuyến thử B → A', from: 'DEV-LOC-B', to: 'DEV-LOC-A', distanceKm: 3, vehicleIds: ['DEV-BIKE', 'DEV-WALK'] },
  ],
}
