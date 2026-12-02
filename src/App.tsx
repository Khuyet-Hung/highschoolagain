import { lazy, Suspense } from 'react'
import { GameApp } from './ui/GameApp'

const DevApp = import.meta.env.DEV ? lazy(() => import('./dev/DevApp')) : null

export function App() {
  const query = new URLSearchParams(window.location.search)
  const developerRoute = window.location.pathname === '/dev' || query.get('dev') === '1' || query.get('scene') === 'evt003'
  if (DevApp && developerRoute) return <Suspense fallback={<p>Đang tải…</p>}><DevApp /></Suspense>
  return <GameApp />
}
