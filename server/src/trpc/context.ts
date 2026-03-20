import { auth } from "../auth";
import { fromNodeHeaders } from "better-auth/node";
import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";

export async function createContext({ req, res }: CreateExpressContextOptions) {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
    });

    return {
        req,
        res,
        session,
        user: session?.user ?? null,
    };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
