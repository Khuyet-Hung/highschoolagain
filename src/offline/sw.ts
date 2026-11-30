/// <reference lib="webworker" />
import { cacheNames, clientsClaim } from 'workbox-core'
import { cleanupOutdatedCaches, createHandlerBoundToURL, getCacheKeyForURL, matchPrecache, precacheAndRoute } from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision?: string | null; integrity?: string }>
}

const assets = self.__WB_MANIFEST
precacheAndRoute(assets)
cleanupOutdatedCaches()
clientsClaim()
registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html')))

// Installation is atomic in Workbox. Also inspect the actual cache on every open:
// a previous successful install does not prove the browser still holds every file.
async function inspect(repair: boolean) {
  const cache = repair ? await caches.open(cacheNames.precache) : null
  for (const asset of assets) {
    if (await matchPrecache(asset.url)) continue
    if (cache) {
      const response = await fetch(new Request(new URL(asset.url, self.registration.scope), { cache: 'reload', integrity: asset.integrity }))
      if (!response.ok) throw new Error('Không tải đủ tài nguyên offline.')
      const key = getCacheKeyForURL(asset.url)
      if (!key) throw new Error('Tài nguyên chưa có trong bộ nội dung offline.')
      await cache.put(key, response)
    }
  }
  let missing = 0
  for (const asset of assets) if (!await matchPrecache(asset.url)) missing++
  return { ready: assets.length > 0 && missing === 0, total: assets.length, missing }
}

self.addEventListener('message', event => {
  if (!['CHECK_OFFLINE', 'DOWNLOAD_OFFLINE'].includes(event.data?.type) || !event.ports[0]) return
  const port = event.ports[0]
  event.waitUntil(inspect(event.data.type === 'DOWNLOAD_OFFLINE')
    .then(result => port.postMessage(result))
    .catch(() => port.postMessage({ ready: false, error: 'Chưa tải đủ nội dung. Kết nối mạng rồi thử lại.' })))
})
