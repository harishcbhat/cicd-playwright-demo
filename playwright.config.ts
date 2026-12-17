import { defineConfig, devices } from "@playwright/test";
  
  const baseURL = process.env.BASE_URL ?? "http://localhost:3000";
  
  export default defineConfig({
    testDir: "tests",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: [["html", { open: "never" }], ["list"]],
    use: { baseURL, trace: "on-first-retry", screenshot: "only-on-failure" },
    projects: [
      { name: "chromium", use: { ...devices["Desktop Chrome"] } },
      { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    ],
    
    // Start the app locally only when no external BASE_URL is given
    webServer: process.env.BASE_URL
      ? undefined
      : { command: "npm run dev", url: "http://localhost:3000/health", reuseExistingServer: !process.env.CI },
  });