import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3137';

export default defineConfig({
  testDir: './tests',
  timeout: 90000,
  workers: 3,
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL,
    viewport: { width: 1280, height: 900 },
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : {},
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3137',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60000,
  },
});
