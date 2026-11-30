import { useCallback, useEffect, useRef, useState } from 'react'

interface CacheStatus { ready: boolean; total?: number; missing?: number; error?: string }
function inspect(worker: ServiceWorker, repair: boolean): Promise<CacheStatus> {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel()
    const timer = window.setTimeout(() => {
      channel.port1.close(); reject(new Error('Quá thời gian tải/kiểm tra nội dung. Hãy thử lại.'))
    }, 30_000)
    channel.port1.onmessage = event => {
      window.clearTimeout(timer); channel.port1.close(); resolve(event.data as CacheStatus)
    }
    worker.postMessage({ type: repair ? 'DOWNLOAD_OFFLINE' : 'CHECK_OFFLINE' }, [channel.port2])
  })
}

export function OfflineStatus() {
  const [status, setStatus] = useState('Đang chuẩn bị nội dung offline…')
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [online, setOnline] = useState(navigator.onLine)
  const registration = useRef<ServiceWorkerRegistration | null>(null)
  const checking = useRef(false)
  const check = useCallback(async (repair = false) => {
    const worker = navigator.serviceWorker?.controller ?? registration.current?.active
    if (!worker || checking.current) return
    checking.current = true; setBusy(true); setReady(false)
    try {
      const result = await inspect(worker, repair)
      const complete = result.ready && !!navigator.serviceWorker.controller
      setReady(complete)
      setStatus(complete ? 'Sẵn sàng chơi offline · Bộ nội dung hiện tại đã tải đủ.' : result.error ?? 'Nội dung offline chưa đủ. Kết nối mạng và tải lại nội dung.')
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Không kiểm tra được nội dung offline.') }
    finally { checking.current = false; setBusy(false) }
  }, [])

  useEffect(() => {
    if (import.meta.env.DEV) { setStatus('Chế độ phát triển · Chạy bản build để tải và kiểm tra offline.'); return }
    if (!('serviceWorker' in navigator) || !window.isSecureContext) {
      setStatus('Trình duyệt hoặc địa chỉ này chưa hỗ trợ offline. Dùng HTTPS hoặc localhost.'); return
    }
    let cancelled = false
    const controllerChanged = () => { if (!cancelled) void check() }
    const networkChanged = () => { if (!cancelled) { setOnline(navigator.onLine); void check() } }
    navigator.serviceWorker.addEventListener('controllerchange', controllerChanged)
    window.addEventListener('online', networkChanged)
    window.addEventListener('offline', networkChanged)
    const observe = (reg: ServiceWorkerRegistration) => {
      const watch = () => {
        const worker = reg.installing
        worker?.addEventListener('statechange', () => {
          if (cancelled) return
          setWaiting(!!reg.waiting)
          if (worker.state === 'redundant' && !reg.active) setStatus('Chưa tải đủ nội dung offline. Kết nối mạng và thử lại.')
          if (reg.active) void check()
        })
      }
      reg.addEventListener('updatefound', watch)
      watch()
    }
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
      .then(async reg => {
        if (cancelled) return
        registration.current = reg; setWaiting(!!reg.waiting); observe(reg)
        await navigator.serviceWorker.ready
        if (!cancelled) void check()
      }).catch(() => { if (!cancelled) setStatus('Không tải được nội dung offline. Kết nối mạng rồi thử lại.') })
    return () => {
      cancelled = true
      navigator.serviceWorker.removeEventListener('controllerchange', controllerChanged)
      window.removeEventListener('online', networkChanged)
      window.removeEventListener('offline', networkChanged)
    }
  }, [check])

  return <aside className="offline-status" aria-label="Trạng thái offline" data-ready={ready}>
    <p aria-live="polite">{status}</p>
    {!import.meta.env.DEV && <>
      <span>{online ? 'Có kết nối mạng' : 'Đang ngắt mạng'}</span>
      <button disabled={busy} onClick={() => {
        const reg = registration.current
        if (reg) {
          void reg.update().catch(() => {}).finally(() => { setWaiting(!!reg.waiting); void check(true) })
        } else { window.location.reload() }
      }}>{busy ? 'Đang tải/kiểm tra…' : 'Tải/kiểm tra nội dung offline'}</button>
      {waiting && <p>Bản mới đã tải. Lưu tiến trình, đóng các cửa sổ game rồi mở lại để dùng bản mới.</p>}
    </>}
  </aside>
}
