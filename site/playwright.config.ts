import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4379'
export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { baseURL },
  webServer: {
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4379',
    url: baseURL,
  },
})
