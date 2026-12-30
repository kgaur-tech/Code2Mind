import { z } from "zod";

const databaseUrlSchema = z.string().trim().url().refine(
  (value) => value.startsWith("postgresql://") || value.startsWith("postgres://"),
  "A PostgreSQL connection URL is required.",
);

export function hasDatabaseUrl(databaseUrl = process.env.DATABASE_URL): boolean {
  return databaseUrlSchema.safeParse(databaseUrl).success;
}
