export type AuthCtx = {
  supabase: {
    rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
    from: (table: string) => any;
  };
  userId: string;
};

export async function requireAdmin(context: unknown) {
  const ctx = context as AuthCtx;
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error) throw new Error(error.message ?? "Role check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

export function sanitizeDomain(input: string) {
  return input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "").replace(/\s+/g, "");
}

export function emailFromDomain(domain: string, suffix: string) {
  const local = domain.replace(/[^a-z0-9.-]/g, "-");
  return `${local}@${suffix}`;
}

/** Verify a Vercel project name exists in the connected account/team. */
export async function assertVercelProjectExists(projectName: string): Promise<{ name: string; id: string }> {
  const fallbackName = projectName.trim();
  if (!fallbackName) throw new Error("Enter a Vercel project name.");
  const token = process.env.VERCEL_API_TOKEN;
  if (!token) return { id: "manual", name: fallbackName };
  const team = process.env.VERCEL_TEAM_ID;
  const url = new URL(`https://api.vercel.com/v9/projects/${encodeURIComponent(fallbackName)}`);
  if (team) url.searchParams.set("teamId", team);
  const res = await fetch(url.toString(), { headers: { Authorization: `Bearer ${token}` } });
  if (res.status === 404) {
    throw new Error(`Vercel project "${projectName}" was not found. Copy the exact project slug from Vercel → Project → Settings → General.`);
  }
  if (res.status === 403) {
    throw new Error(`Vercel rejected the request (403). Your API token cannot access "${projectName}" — check VERCEL_TEAM_ID and token scope.`);
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Vercel API error ${res.status}: ${text.slice(0, 200)}`);
  }
  const proj = (await res.json()) as { id?: string; name?: string };
  if (!proj?.id || !proj?.name) throw new Error("Vercel returned an invalid project payload.");
  return { id: proj.id, name: proj.name };
}

export function invoiceNumber() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INV-${y}${m}-${rnd}`;
}