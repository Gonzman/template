import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required. Add it to server/.env.");
}

const pool = new Pool({ connectionString });

export const db = drizzle(pool);
