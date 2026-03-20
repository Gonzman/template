import { initTRPC, TRPCError } from "@trpc/server";
import { z } from "zod";
import type { Context } from "./context";

const t = initTRPC.context<Context>().create();
const publicProcedure = t.procedure;

const protectedProcedure = t.procedure.use(({ ctx, next }) => {
    if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
    return next({ ctx: { ...ctx, user: ctx.user } }); // narrows type
});

export const appRouter = t.router({
    ping: publicProcedure.query(() => ({
        ok: true,
        ts: new Date().toISOString(),
    })),

    me: protectedProcedure.query(({ ctx }) => {
        return ctx.user;
    }),

    updateName: protectedProcedure
        .input(z.object({ name: z.string().min(1) }))
        .mutation(async ({ ctx, input }) => {
            // In a real app, persist this in your database.
            return {
                userId: ctx.user.id,
                name: input.name,
            };
        }),
});

export type AppRouter = typeof appRouter;
