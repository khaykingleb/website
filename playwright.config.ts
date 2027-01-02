import { defineConfig } from "@playwright/test";

const SITE_PORT = "3100";
const SITE_URL = `http://127.0.0.1:${SITE_PORT}`;
const FAKE_SERVER_PORT = "3101";
const FAKE_SERVER_URL = `http://127.0.0.1:${FAKE_SERVER_PORT}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"]],
  use: {
    // NOTE:
    // Already installed on developer machines and on GitHub runners.
    channel: "chrome",
    baseURL: SITE_URL,
    trace: "retain-on-failure",
  },
  // The fake server must be first. The build creates the home page, and it needs
  // the list of posts for that.
  webServer: [
    {
      command: "node tests/e2e/fake-server.mjs",
      env: { PORT: FAKE_SERVER_PORT },
      url: `${FAKE_SERVER_URL}/rest/v1/posts`,
    },
    {
      // Starts without the posts from earlier runs. The site caches them for up
      // to a day, which would hide an edit in the fake server.
      command: `rm -rf .next/cache/fetch-cache && pnpm build && pnpm start --hostname 127.0.0.1 --port ${SITE_PORT}`,
      env: {
        NEXT_PUBLIC_SUPABASE_URL: FAKE_SERVER_URL,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "fake",
        NOTION_API_BASE_URL: `${FAKE_SERVER_URL}/notion`,
      },
      url: SITE_URL,
      timeout: 180_000,
    },
  ],
});
