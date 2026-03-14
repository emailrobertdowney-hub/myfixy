import { db, systemLogsTable } from "@workspace/db";

export async function log(level: "info" | "warn" | "error", message: string, context?: object) {
  try {
    await db.insert(systemLogsTable).values({ level, message, context: context ?? null });
  } catch {
    console.error("Failed to write log to DB:", message);
  }
  const ts = new Date().toISOString();
  console.log(`[${ts}] [${level.toUpperCase()}] ${message}`, context ?? "");
}
