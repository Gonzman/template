import "dotenv/config";

import cors from "cors";
import express from "express";
import { toNodeHandler } from "better-auth/node";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { auth } from "./auth";
import { createContext } from "./trpc/context";
import { appRouter } from "./trpc/router";

const app = express();
const port = Number(process.env.PORT ?? 3000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

app.use(
    cors({
        origin: clientOrigin,
        credentials: true,
    }),
);

// Better Auth must be mounted before express.json() to avoid pending auth requests.
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use(
    "/api/trpc",
    createExpressMiddleware({
        router: appRouter,
        createContext,
    }),
);

app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});
