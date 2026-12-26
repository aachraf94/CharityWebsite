import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  // `prisma generate` does not need a database, so the URL may be absent there.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
