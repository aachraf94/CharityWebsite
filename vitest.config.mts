import "dotenv/config";
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: {
    // Integration tests share one database, so test files run one after the other.
    fileParallelism: false,
    testTimeout: 20_000,
    // Set TEST_DATABASE_URL to keep test rows out of the development database.
    env: { DATABASE_URL: process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL ?? "" },
  },
});
