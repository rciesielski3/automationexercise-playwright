import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 1,
  forbidOnly: true,
  retries: 0,
  reporter: "list",
  timeout: 20_000,
  expect: {
    timeout: 5_000,
  },
  use: {
    baseURL: "https://automationexercise.com",
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "mock",
      testMatch: "**/*.mock.spec.ts",
    },
    {
      name: "live-ui",
      testMatch: "**/*.ui.spec.ts",
    },
    {
      name: "live-api",
      testMatch: "**/*.api.spec.ts",
    },
  ],
});
