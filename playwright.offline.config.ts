import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/offline',
  outputDir: './test-results-offline',
  timeout: 60_000,
  workers: 1,
  use: { channel: 'msedge', baseURL: 'http://127.0.0.1:5188', headless: true, viewport: { width: 1440, height: 1100 } },
  webServer: { command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5188 --strictPort', url: 'http://127.0.0.1:5188', reuseExistingServer: false },
})
