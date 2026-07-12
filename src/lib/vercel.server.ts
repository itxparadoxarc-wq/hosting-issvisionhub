const VERCEL_API = "https://api.vercel.com";

export type VercelAuthCtx = {
  supabase: {
    rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
    from: (table: string) => any;
  };
  userId: string;
};

export async function vercelFetch(path: string, init: RequestInit = {}) {
  const token = process.env.VERCEL_API_TOKEN;
  if (!token) {
    return new Response(JSON.stringify({ error: "Hosting telemetry is not connected yet." }), {
      status: 503,
      headers: { "content-type": "application/json" },
    });
  }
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

export async function isAdmin(context: VercelAuthCtx) {
  const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  return Boolean(data);
}

export async function assertAdmin(context: unknown) {
  if (!(await isAdmin(context as VercelAuthCtx))) throw new Error("Forbidden: admin only");
}

export async function assertOwnsProjectName(context: unknown, projectName: string) {
  const ctx = context as VercelAuthCtx;
  if (await isAdmin(ctx)) return;
  const { data } = await ctx.supabase
    .from("profiles")
    .select("id")
    .eq("id", ctx.userId)
    .eq("vercel_project_name", projectName)
    .limit(1);
  const rows = (data as Array<unknown> | null) ?? [];
  if (rows.length === 0) throw new Error("Forbidden: this Vercel project is not linked to your account");
}