import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db.ts";
import * as schema from "./schema";

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    trustedOrigins: [process.env.CLIENT_ORIGIN ?? "http://localhost:5173"],
    secret:
        process.env.BETTER_AUTH_SECRET ??
        "please-change-me-in-production-32-chars-min",
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: {
        enabled: true,
    },
    // socialProviders: { github: { clientId, clientSecret } }
});

export type Session = typeof auth.$Infer.Session;
