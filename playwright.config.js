
// @ts-check
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import dotenv from "dotenv";

dotenv.config();

// Supported browsers
const allBrowsers = [
  { name: "chromium", device: devices["Desktop Chrome"] },
  { name: "firefox", device: devices["Desktop Firefox"] },
  { name: "webkit", device: devices["Desktop Safari"] },
];

// Browser selection from .env
const selectedBrowsers = (process.env.BROWSERS || "chromium,firefox,webkit")
  .split(",")
  .map((browser) => browser.trim().toLowerCase());

// Select active browsers
const activeBrowsers = allBrowsers.filter((browser) =>
  selectedBrowsers.includes(browser.name)
);

// Validate browser selection
if (activeBrowsers.length === 0) {
  throw new Error(
    `No valid browsers selected: ${selectedBrowsers.join(", ")}`
  );
}

// Playwright BDD configuration
const testDir = defineBddConfig({
  features: "./features/**/*.feature",
  steps: [
    "./steps/**/*.js",
    "./fixtures/**/*.js",
    "./hooks/**/*.js",
  ],
});

export default defineConfig({
  testDir,

  // Global setup and output
  globalSetup: "./utils/cleanAllure.js",
  outputDir: "./screenshots",

  // Parallel execution
  fullyParallel: true,
  workers: 4,

  // CI settings
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  // Reporters
  reporter: [
    ["line"],
    ["allure-playwright"],
    ["html", { open: "never" }],
  ],

  // Shared browser settings
  use: {
    baseURL: process.env.BASE_URL,
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },

  // Run tests on all selected browsers
  projects: activeBrowsers.map((browser) => ({
    name: browser.name,
    use: {
      ...browser.device,
    },
  })),
});
