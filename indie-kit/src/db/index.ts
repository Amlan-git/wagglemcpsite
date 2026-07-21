import { drizzle } from "drizzle-orm/postgres-js";

const databaseUrl =
  process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/postgres";

export const db = drizzle(databaseUrl);
