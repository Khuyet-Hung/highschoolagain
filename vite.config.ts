import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { inkPlugin } from './tools/ink-plugin.ts'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), inkPlugin(), VitePWA({
    strategies: 'injectManifest',
    srcDir: 'src/offline',
    filename: 'sw.ts',
    injectRegister: false,
    registerType: 'prompt',
    devOptions: { enabled: false },
    includeAssets: ['icon.svg'],
    manifest: {
      name: 'High School Again', short_name: 'High School Again', lang: 'vi',
      description: 'Màn thử nền tảng High School Again, có thể mở offline sau khi tải đủ nội dung.',
      start_url: './', scope: './', display: 'standalone',
      theme_color: '#315d53', background_color: '#f4f0e6',
      icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
    },
    injectManifest: {
      rollupFormat: 'iife',
      maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
      globPatterns: ['**/*.{html,js,css,json,webmanifest,png,jpg,jpeg,webp,avif,svg,ico,woff,woff2,ttf,otf,mp3,ogg,wav,m4a,wasm,ink}'],
    },
  })],
  base: './',
  test: { include: ['src/**/*.test.ts'] },
})
