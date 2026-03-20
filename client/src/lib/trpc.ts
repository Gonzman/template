import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../../../server/src/trpc/router";

const apiBaseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const trpc = createTRPCClient<AppRouter>({
    links: [
        httpBatchLink({
            url: `${apiBaseUrl}/api/trpc`,
            fetch: (url, opts) =>
                fetch(url, { ...opts, credentials: "include" }),
        }),
    ],
});
