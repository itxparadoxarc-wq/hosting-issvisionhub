import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdmin, assertOwnsProjectName, vercelFetch, type VercelAuthCtx } from "./vercel.server";

/** Auth: any signed-in user. Fetches Vercel deployments for a Vercel project name. */
export const getVercelDeployments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: { projectName: string; limit?: number }) =>
    z.object({ projectName: z.string().min(1), limit: z.number().int().min(1).max(50).optional() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await assertOwnsProjectName(context, data.projectName);
    const res = await vercelFetch(`/v6/deployments?app=${encodeURIComponent(data.projectName)}&limit=${data.limit ?? 20}`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    const json = (await res.json()) as { deployments: Array<Record<string, unknown>> };
    return {
      deployments: (json.deployments ?? []).map((d) => ({
        uid: d.uid as string,
        name: d.name as string,
        url: d.url as string,
        state: d.state as string,
        readyState: d.readyState as string,
        created: d.created as number,
        target: d.target as string | null,
        creator: (d.creator as { username?: string } | undefined)?.username ?? null,
      })),
    };
  });

/** Auth: signed-in user. Fetches Vercel project metadata (framework, latest deploy, domains). */
export const getVercelProject = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: { projectName: string }) => z.object({ projectName: z.string().min(1) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertOwnsProjectName(context, data.projectName);
    const res = await vercelFetch(`/v9/projects/${encodeURIComponent(data.projectName)}`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    return await res.json();
  });

/**
 * Auth: signed-in user. Fetches usage for a Vercel projectId. Callers supply
 * the projectName they own; we resolve the Vercel projectId server-side after
 * confirming ownership.
 */
export const getVercelUsage = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: { projectName: string; from?: number; to?: number }) =>
    z.object({ projectName: z.string().min(1), from: z.number().optional(), to: z.number().optional() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await assertOwnsProjectName(context, data.projectName);
    // Resolve Vercel projectId from name server-side (never trust a client-supplied id).
    const projRes = await vercelFetch(`/v9/projects/${encodeURIComponent(data.projectName)}`);
    if (!projRes.ok) return { available: false, error: `Vercel project lookup failed (${projRes.status})` };
    const proj = (await projRes.json()) as { id?: string };
    if (!proj.id) return { available: false, error: "Vercel project has no id" };
    const to = data.to ?? Date.now();
    const from = data.from ?? to - 30 * 24 * 60 * 60 * 1000;
    const res = await vercelFetch(
      `/v1/analytics/usage?projectId=${encodeURIComponent(proj.id)}&from=${from}&to=${to}`,
    );
    if (!res.ok) {
      // Analytics endpoint requires Pro plan; return graceful fallback
      return { available: false, error: `Vercel analytics unavailable (${res.status})` };
    }
    return { available: true, data: await res.json() };
  });

/** Admin only. Lists all Vercel projects in the connected account/team. */
export const listAllVercelProjects = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context as VercelAuthCtx);
    const res = await vercelFetch(`/v9/projects?limit=100`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    const json = (await res.json()) as { projects: Array<Record<string, unknown>> };
    return {
      projects: (json.projects ?? []).map((p) => ({
        id: (p.id as string) ?? "",
        name: (p.name as string) ?? "",
        framework: (p.framework as string | null) ?? null,
        createdAt: (p.createdAt as number) ?? 0,
        updatedAt: (p.updatedAt as number) ?? 0,
      })),
    };
  });

/** Fetches Vercel domain records for a project (owner or admin only). */
export const getVercelDomains = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: { projectName: string }) => z.object({ projectName: z.string().min(1) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertOwnsProjectName(context, data.projectName);
    const res = await vercelFetch(`/v9/projects/${encodeURIComponent(data.projectName)}/domains`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    return await res.json();
  });
