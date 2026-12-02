import { useState } from 'react'
import type { WorldActions } from '../../game/worldActions'
import type { WorldState } from '../../game/gameStore'
import { formatGameTime } from '../../game/gameTime'
import { AlarmClockGame } from '../../minigames/alarm-clock/AlarmClockGame'

interface Props {
  actions: WorldActions
  world: WorldState
  disabled: boolean
  busy: boolean
  run: (work: () => Promise<unknown>, success?: string) => Promise<void>
}

export function TravelSleepPanel({ actions, world, disabled, busy, run }: Props) {
  const [, refresh] = useState(0)
  const [settingAlarm, setSettingAlarm] = useState(false)
  const [routeId, setRouteId] = useState('')
  const [vehicleId, setVehicleId] = useState('')
  const [alarm, setAlarm] = useState('06:00')
  const routes = actions.routesFrom(world.locationId)
  const route = routes.find(route => route.id === routeId) ?? routes[0]
  const vehicles = route ? actions.vehiclesFor(route.id) : []
  const vehicle = vehicles.find(vehicle => vehicle.id === vehicleId) ?? vehicles[0]
  const travel = route && vehicle ? actions.previewTravel(route.id, vehicle.id) : null
  const alarmMatch = /^(\d{2}):(\d{2})$/.exec(alarm)
  const alarmMinute = alarmMatch && Number(alarmMatch[1]) < 24 && Number(alarmMatch[2]) < 60 ? Number(alarmMatch[1]) * 60 + Number(alarmMatch[2]) : null
  const sleep = actions.canSleep && alarmMinute !== null && alarmMinute >= 0 && alarmMinute < 1440 ? actions.previewSleep(alarmMinute) : null
  const attempt = actions.sleepAttempt
  return <section className="travel-sleep" aria-label="Di chuyển và ngủ báo thức">
    <p>Tuyến 3 km và tốc độ phương tiện dưới đây chỉ là dữ liệu thử, chưa chốt bản đồ chính thức.</p>
    <div className="action-cards">
      <fieldset disabled={disabled}>
        <legend>Di chuyển</legend>
        {route && vehicle && travel ? <>
          <label>Tuyến đường <select aria-label="Tuyến đường" value={route.id} onChange={event => setRouteId(event.target.value)}>{routes.map(route => <option key={route.id} value={route.id}>{route.name}</option>)}</select></label>
          <label>Phương tiện <select aria-label="Phương tiện" value={vehicle.id} onChange={event => setVehicleId(event.target.value)}>{vehicles.map(vehicle => <option key={vehicle.id} value={vehicle.id}>{vehicle.name}</option>)}</select></label>
          <p>{route.distanceKm} km · {vehicle.speedKmh} km/h</p>
          <p data-testid="travel-preview">Thời lượng: {travel.durationMinutes} phút · Giờ đến: {formatGameTime(travel.arrival)} · {travel.to}</p>
          <button onClick={() => void run(() => actions.confirm(travel), 'Đã di chuyển và tự động lưu.')}>Xác nhận di chuyển</button>
        </> : <p>Chưa có tuyến đường khả dụng tại địa điểm này.</p>}
      </fieldset>
      <fieldset disabled={disabled}>
        <legend>Ngủ và báo thức</legend>
        <p>Phòng thử: DEV-LOC-A · Có thể ngủ từ 21:00 đến trước 06:00.</p>
        {actions.canSleep ? <>
        {!settingAlarm ? <button onClick={() => setSettingAlarm(true)}>Đi ngủ</button> : <>
        <label>Giờ báo thức <input type="time" required step="60" value={alarm} onChange={event => setAlarm(event.target.value)} /></label>
        {sleep ? <p data-testid="sleep-preview">Thời lượng ngủ: {sleep.durationMinutes} phút · Báo thức: {formatGameTime(sleep.arrival)}. Có thể thức trễ 0, 15, 30 hoặc 60 phút tùy kết quả.</p> : <p>Chọn giờ báo thức hợp lệ.</p>}
        <button disabled={!sleep} onClick={() => sleep && void run(() => actions.confirm(sleep), 'Đến giờ báo thức. Chốt vạch để thức dậy.')}>Xác nhận ngủ</button>
        <button onClick={() => setSettingAlarm(false)}>Hủy đặt báo thức</button>
        </>}
        </> : <p>Chưa thể đi ngủ tại đây hoặc vào giờ này.</p>}
      </fieldset>
    </div>
    {attempt && <AlarmClockGame attempt={attempt} disabled={busy}
      onStop={position => { actions.stopSleep(position); refresh(value => value + 1) }}
      onFinish={() => void run(() => actions.finishSleep(), 'Đã thức dậy và tự động lưu.')}
      onAbort={() => void run(() => actions.abortSleep(), 'Đã trở lại trước khi ngủ.')} />}
  </section>
}
