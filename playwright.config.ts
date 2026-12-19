import { defineConfig } from '@playwright/test';
import { validateBaseURL } from './utils/validations';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, /* Run tests in files in parallel */
  forbidOnly: !!process.env.CI, /* Fail the build on CI if you accidentally left test.only in the source code */
  retries: process.env.CI ? 2 : 0, /* Retry on CI only */
  workers: process.env.CI ? 1 : undefined,   /* Opt out of parallel tests on CI. */
  globalSetup: './tests/setup/global-setup.ts',
  reporter: 'html',
  use: {
    baseURL: validateBaseURL(process.env.BASE_URL),
    extraHTTPHeaders: { Accept: 'application/json' }
  },
  projects: [
    {
      name: 'teardown',
      testMatch: '**/global-teardown.ts',
    },
    {
      name: 'api-tests',
      testMatch: '**/*-spec.ts',
      teardown: 'teardown'
    }
  ]
});