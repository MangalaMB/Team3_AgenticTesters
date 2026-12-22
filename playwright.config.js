
// @ts-check
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import dotenv from "dotenv";

dotenv.config();

/**
 * Playwright BDD Configuration
 */
const testDir = defineBddConfig({
  features: "./features/**/*.feature",
  steps: [
    "./steps/**/*.js",
    "./fixtures/**/*.js",
    "./hooks/**/*.js",
  ],
});

/**
 * Playwright Test Configuration
 */
export default defineConfig({
  testDir,

  // Test output folder
  outputDir: "./screenshots",

  globalSetup: "./utils/cleanAllure.js",

  globalTeardown: "./utils/global-teardown.js",

  globalSetup: "./utils/cleanAllure.js",
  // Run tests in parallel
  fullyParallel: true,

  // Fail CI build if test.only is present
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice in Jenkins
  retries: process.env.CI ? 2 : 0,

  // Parallel workers
  workers: process.env.CI ? 3 : undefined,

  // Reporters
  reporter: [
    ["line"],
    ["allure-playwright"],
    ["html"],
  ],

  // Shared settings
  use: {
    baseURL: process.env.BASE_URL,
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },

  // Browser projects
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
      },
    },
    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
      },
    },
  ],
});
