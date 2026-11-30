import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/offline/**',
  use: { channel: 'msedge', baseURL: 'http://127.0.0.1:5187', viewport: { width: 1440, height: 1100 }, headless: true },
  webServer: { command: 'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5187 --strictPort --bypass-lock', url: 'http://127.0.0.1:5187', reuseExistingServer: false },
})
