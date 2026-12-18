// @ts-check
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import dotenv from "dotenv";

dotenv.config();

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const testDir = defineBddConfig({
  features: "./features/**/*.feature",
  steps: ["./steps/**/*.js", "./fixtures/**/*.js", "./hooks/**/*.js"],
});
export default defineConfig({
  testDir,
  globalSetup: "./utils/cleanAllure.js",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [["line"], ["allure-playwright"], ["html"]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    baseURL: process.env.BASE_URL,
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    // Login setup - successful login only
    // {
    //   name: "setup-chromium",
    //   testMatch: /.*Login\.feature\.spec\.js/,
    //   grep: /Successful login with valid credentials/,

    //   use: {
    //     ...devices["Desktop Chrome"],
    //     storageState: { cookies: [], origins: [] },
    //   },
    // },

    // // Authenticated tests - Chromium
    // {
    //   name: "chromium-auth",
    //   dependencies: ["setup-chromium"],
    //   testIgnore: /.*Login\.feature\.spec\.js/,
    //   use: {
    //     ...devices["Desktop Chrome"],
    //     storageState: "storageState/admin.json",
    //   },

      // Authenticated tests - Firefox
      // {
      //   name: "firefox-auth",
      //   testIgnore: /.*Login\.feature\.spec\.js/,
      //   use: {
      //     ...devices["Desktop Firefox"],
      //     storageState: "storageState/admin.json",
      //   },
      // },

      // // Authenticated tests - WebKit
      // {
      //   name: "webkit-auth",
      //   testIgnore: /.*Login\.feature\.spec\.js/,
      //   use: {
      //     ...devices["Desktop Safari"],
      //     storageState: "storageState/admin.json",
      //   },
   // },
 // ],
  {
    name: "chromium",
    use: { ...devices["Desktop Chrome"] },
  },
],

  // {
  //   name: 'firefox',
  //   use: { ...devices['Desktop Firefox'] },
  // },

  // {
  //   name: 'webkit',
  //   use: { ...devices['Desktop Safari'] },
  // },

  /* Test against mobile viewports. */
  // {
  //   name: 'Mobile Chrome',
  //   use: { ...devices['Pixel 5'] },
  // },
  // {
  //   name: 'Mobile Safari',
  //   use: { ...devices['iPhone 12'] },
  // },

  /* Test against branded browsers. */
  // {
  //   name: 'Microsoft Edge',
  //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
  // },
  // {
  //   name: 'Google Chrome',
  //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
  // },

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
