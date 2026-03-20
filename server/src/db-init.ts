import "dotenv/config";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required. Add it to server/.env.");
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function connectWithRetry(
    pool: Pool,
    retries = 20,
    delayMs = 1500,
): Promise<void> {
    for (let attempt = 1; attempt <= retries; attempt += 1) {
        try {
            const client = await pool.connect();
            client.release();
            return;
        } catch (error) {
            if (attempt === retries) {
                throw error;
            }
            console.log(
                `DB not ready yet (attempt ${attempt}/${retries}), retrying...`,
            );
            await wait(delayMs);
        }
    }
}

async function main() {
    const pool = new Pool({ connectionString });

    try {
        await connectWithRetry(pool);
        console.log("Database connection is ready.");
    } finally {
        await pool.end();
    }
}

await main();
