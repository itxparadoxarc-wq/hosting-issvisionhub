import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Vercel-safe placeholder kept for old imports. Password recovery now uses
 * the browser auth client so GitHub → Vercel deployments do not need a private
 * service-role key at runtime.
 */

export const requestPasswordReset = createServerFn({ method: "POST" })
  .validator((d: { email: string; origin: string }) =>
    z.object({ email: z.string().email(), origin: z.string().url() }).parse(d),
  )
  .handler(async () => {
    return { ok: true };
  });

export const consumePasswordReset = createServerFn({ method: "POST" })
  .validator((d: { token: string; newPassword: string }) =>
    z.object({ token: z.string().min(20), newPassword: z.string().min(8).max(200) }).parse(d),
  )
  .handler(async () => {
    throw new Error("Request a fresh reset link from the sign-in page.");
  });
