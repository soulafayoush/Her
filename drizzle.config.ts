import { defineConfig } from "drizzle-kit";

// drizzle-kit does not load .env by itself; in CI the variables already exist
try {
  process.loadEnvFile(".env");
} catch {
  /* no .env file */
}

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
