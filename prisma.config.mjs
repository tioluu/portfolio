import "dotenv/config";
import { defineConfig } from "prisma/config";

// Migrations need Neon's direct connection, not the pooled one the site uses.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node prisma/seed.mjs",
  },
  datasource: {
    url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || "",
  },
});
