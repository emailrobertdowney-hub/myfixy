import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Use Postgres - either from DATABASE_URL or default local Postgres
const databaseUrl = process.env.DATABASE_URL || "postgresql://postgres:password@localhost:5432/myfixy";

const client = postgres(databaseUrl);
export const db = drizzle(client, { schema });

export * from "./schema";
