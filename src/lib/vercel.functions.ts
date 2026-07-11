import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = {
  supabase: {
    rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
  };
  userId: string;
};

const VERCEL_API = "https://api.vercel.com";

function vercelFetch(path: string, init: RequestInit = {}) {
  const token = process.env.VERCEL_API_TOKEN;
  if (!token) throw new Error("VERCEL_API_TOKEN not configured");
  const team = process.env.VERCEL_TEAM_ID;
  const url = new URL(path.startsWith("http") ? path : `${VERCEL_API}${path}`);
  if (team && !url.searchParams.has("teamId")) url.searchParams.set("teamId", team);
  return fetch(url.toString(), {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
}

async function assertAdmin(context: unknown) {
  const ctx = context as AuthCtx;
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error) throw new Error(error.message ?? "Role check failed");
  if (!data) throw new Error("Forbidden: admin only");
}

/** Auth: any signed-in user. Fetches Vercel deployments for a Vercel project name. */
export const getVercelDeployments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { projectName: string; limit?: number }) =>
    z.object({ projectName: z.string().min(1), limit: z.number().int().min(1).max(50).optional() }).parse(d),
  )
  .handler(async ({ data }) => {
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
  .inputValidator((d: { projectName: string }) => z.object({ projectName: z.string().min(1) }).parse(d))
  .handler(async ({ data }) => {
    const res = await vercelFetch(`/v9/projects/${encodeURIComponent(data.projectName)}`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    return await res.json();
  });

/** Auth: signed-in user. Fetches analytics/bandwidth usage summary for a project. */
export const getVercelUsage = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { projectId: string; from?: number; to?: number }) =>
    z.object({ projectId: z.string().min(1), from: z.number().optional(), to: z.number().optional() }).parse(d),
  )
  .handler(async ({ data }) => {
    const to = data.to ?? Date.now();
    const from = data.from ?? to - 30 * 24 * 60 * 60 * 1000;
    const res = await vercelFetch(
      `/v1/analytics/usage?projectId=${encodeURIComponent(data.projectId)}&from=${from}&to=${to}`,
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
    await assertAdmin(context as AuthCtx);
    const res = await vercelFetch(`/v9/projects?limit=100`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    const json = (await res.json()) as { projects: Array<Record<string, unknown>> };
    return {
      projects: (json.projects ?? []).map((p) => ({
        id: p.id as string,
        name: p.name as string,
        framework: p.framework as string | null,
        createdAt: p.createdAt as number,
        updatedAt: p.updatedAt as number,
        targets: p.targets as Record<string, unknown> | null,
      })),
    };
  });

/** Fetches Vercel domain records for a project. */
export const getVercelDomains = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { projectName: string }) => z.object({ projectName: z.string().min(1) }).parse(d))
  .handler(async ({ data }) => {
    const res = await vercelFetch(`/v9/projects/${encodeURIComponent(data.projectName)}/domains`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel API ${res.status}: ${text}`);
    }
    return await res.json();
  });
