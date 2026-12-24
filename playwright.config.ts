import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  use: { baseURL: "http://127.0.0.1:4322" },
  projects: [
    { name: "móvil", use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: "escritorio", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "npm run preview -- --port 4322 --ignore-lock",
    url: "http://127.0.0.1:4322/",
    reuseExistingServer: false,
  },
});
