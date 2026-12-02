import { addMinutes } from './gameTime'
import type { GameTime } from './gameTime'
import type { WorldState } from './gameStore'
import type { SaveSession } from '../features/saves/SaveSession'
import { wakeResult } from './sleep'
import type { WakeResult } from './sleep'

export interface SleepAttempt { readonly preview: ActionPreview; readonly result?: WakeResult }

export interface TravelRoute {
  readonly id: string
  readonly name: string
  readonly from: string
  readonly to: string
  readonly distanceKm?: number
  readonly durationMinutes?: number
  readonly vehicleIds: readonly string[]
}
export interface TravelVehicle { readonly id: string; readonly name: string; readonly speedKmh: number }
export interface TravelCatalog { readonly routes: readonly TravelRoute[]; readonly vehicles: readonly TravelVehicle[] }
export type ActionPreview = Readonly<{
  kind: 'travel' | 'sleep'
  durationMinutes: number
  departure: GameTime
  arrival: GameTime
  from: string
  to: string
}>

export function travelMinutes(distanceKm: number, speedKmh: number): number {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0 || !Number.isFinite(speedKmh) || speedKmh <= 0) throw new Error('Khoảng cách và tốc độ phải là số hữu hạn lớn hơn 0.')
  const minutes = Math.ceil((distanceKm / speedKmh * 60) / 5) * 5
  if (!Number.isSafeInteger(minutes) || minutes < 5) throw new Error('Thời lượng di chuyển vượt giới hạn.')
  return minutes
}

export function sleepMinutes(currentMinute: number, alarmMinute: number): number {
  if (![currentMinute, alarmMinute].every(value => Number.isInteger(value) && value >= 0 && value < 1440)) throw new Error('Giờ ngủ và báo thức phải nằm trong 00:00–23:59.')
  return (alarmMinute - currentMinute + 1440) % 1440 || 1440
}

// Quotes carry the source snapshot by identity; stale or fabricated quotes cannot run.
export class WorldActions {
  private catalog: TravelCatalog
  private previews = new WeakMap<ActionPreview, WorldState>()
  private attempt: SleepAttempt | null = null
  private sleepLocationIds: readonly string[]
  get sleepAttempt() { return this.attempt }
  get canSleep() {
    const world = this.session.store.getState().world
    return this.sleepLocationIds.includes(world.locationId) && (world.time.minuteOfDay >= 1260 || world.time.minuteOfDay < 360)
  }
  constructor(private session: SaveSession, catalog: TravelCatalog, sleepLocationIds: readonly string[] = []) {
    this.sleepLocationIds = [...sleepLocationIds]
    for (const locationId of this.sleepLocationIds) {
      const initial = session.store.getInitialState()
      session.store.validate({ world: { ...initial.world, locationId }, eventProgress: { ...initial.eventProgress, activeId: null } })
    }
    this.catalog = structuredClone(catalog)
    const vehicles = new Set<string>(), routes = new Set<string>()
    for (const vehicle of this.catalog.vehicles) {
      if (!vehicle.id.trim() || vehicles.has(vehicle.id) || !vehicle.name.trim()) throw new Error('Phương tiện có mã/tên rỗng hoặc trùng mã.')
      travelMinutes(1, vehicle.speedKmh)
      vehicles.add(vehicle.id)
    }
    for (const route of this.catalog.routes) {
      if (!route.id.trim() || routes.has(route.id) || !route.name.trim() || !route.from.trim() || !route.to.trim() || route.from === route.to) throw new Error('Tuyến đường không hợp lệ hoặc trùng mã.')
      if (route.durationMinutes !== undefined) {
        if (route.distanceKm !== undefined || !Number.isSafeInteger(route.durationMinutes) || route.durationMinutes < 5 || route.durationMinutes % 5 || route.vehicleIds.length) throw new Error(`Thời lượng cố định của tuyến không hợp lệ: ${route.id}`)
      } else {
        if (!route.vehicleIds.length || new Set(route.vehicleIds).size !== route.vehicleIds.length || route.vehicleIds.some(id => !vehicles.has(id))) throw new Error(`Phương tiện của tuyến không hợp lệ: ${route.id}`)
        travelMinutes(route.distanceKm!, this.catalog.vehicles.find(vehicle => vehicle.id === route.vehicleIds[0])!.speedKmh)
      }
      // Validate route endpoints against the same world registry used by save/load.
      for (const locationId of [route.from, route.to]) {
        const snapshot = session.store.getInitialState()
        session.store.validate({ world: { ...snapshot.world, locationId }, eventProgress: { ...snapshot.eventProgress, activeId: null } })
      }
      routes.add(route.id)
    }
  }
  routesFrom(locationId: string): readonly TravelRoute[] {
    return structuredClone(this.catalog.routes.filter(route => route.from === locationId))
  }
  vehiclesFor(routeId: string): readonly TravelVehicle[] {
    const route = this.catalog.routes.find(route => route.id === routeId)
    return structuredClone(this.catalog.vehicles.filter(vehicle => route?.vehicleIds.includes(vehicle.id)))
  }
  private preview(kind: ActionPreview['kind'], durationMinutes: number, to: string): ActionPreview {
    const world = this.session.store.getState().world
    const quote = Object.freeze({ kind, durationMinutes, departure: Object.freeze({ ...world.time }), arrival: Object.freeze(addMinutes(world.time, durationMinutes)), from: world.locationId, to })
    this.previews.set(quote, world)
    return quote
  }
  previewTravel(routeId: string, vehicleId?: string): ActionPreview {
    const route = this.catalog.routes.find(route => route.id === routeId)
    const vehicle = this.catalog.vehicles.find(vehicle => vehicle.id === vehicleId)
    if (!route || route.from !== this.session.store.getState().world.locationId) throw new Error('Tuyến hoặc phương tiện không khả dụng tại địa điểm hiện tại.')
    if (route.durationMinutes !== undefined) {
      if (vehicleId !== undefined) throw new Error('Tuyến có thời lượng cố định không sử dụng phương tiện.')
      return this.preview('travel', route.durationMinutes, route.to)
    }
    if (!vehicle || !vehicleId || !route.vehicleIds.includes(vehicleId)) throw new Error('Tuyến hoặc phương tiện không khả dụng tại địa điểm hiện tại.')
    return this.preview('travel', travelMinutes(route.distanceKm!, vehicle.speedKmh), route.to)
  }
  previewSleep(alarmMinute: number): ActionPreview {
    if (!this.canSleep) throw new Error('Chỉ đi ngủ trong phòng từ 21:00 đến trước 06:00.')
    const world = this.session.store.getState().world
    return this.preview('sleep', sleepMinutes(world.time.minuteOfDay, alarmMinute), world.locationId)
  }
  async confirm(preview: ActionPreview): Promise<void> {
    if (this.previews.get(preview) !== this.session.store.getState().world) throw new Error('Trạng thái đã thay đổi hoặc bản xem trước không hợp lệ. Hãy xem lại thời lượng rồi xác nhận.')
    if (preview.kind === 'sleep') {
      if (!this.canSleep) throw new Error('Chưa thể đi ngủ tại đây hoặc vào giờ này.')
      await this.session.beginMinigame()
      this.attempt = Object.freeze({ preview })
      return
    }
    await this.session.applyResult({ durationMinutes: preview.durationMinutes, ...(preview.kind === 'travel' ? { destinationId: preview.to } : {}) })
  }
  stopSleep(position: number) {
    if (!this.attempt || !this.session.minigameActive) throw new Error('Không có lượt thức dậy đang chạy.')
    if (this.attempt.result) return this.attempt.result
    const result = wakeResult(this.attempt.preview.durationMinutes, position)
    this.attempt = Object.freeze({ ...this.attempt, result })
    return result
  }
  async finishSleep() {
    const attempt = this.attempt
    if (!attempt?.result) throw new Error('Hãy chốt vạch trước khi thức dậy.')
    await this.session.finishMinigame({ durationMinutes: attempt.preview.durationMinutes + attempt.result.delayMinutes })
    this.attempt = null
  }
  async abortSleep() {
    if (!this.attempt) throw new Error('Không có lượt thức dậy đang chạy.')
    await this.session.abortMinigame()
    this.attempt = null
  }
}
