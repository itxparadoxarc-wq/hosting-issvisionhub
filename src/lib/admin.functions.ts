import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = {
  supabase: { rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }> };
  userId: string;
};

async function requireAdmin(context: unknown) {
  const ctx = context as AuthCtx;
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error) throw new Error(error.message ?? "Role check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

function sanitizeDomain(input: string) {
  return input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "").replace(/\s+/g, "");
}
function emailFromDomain(domain: string, suffix: string) {
  const local = domain.replace(/[^a-z0-9.-]/g, "-");
  return `${local}@${suffix}`;
}

/**
 * Verify a Vercel project name exists in the connected account/team
 * before we persist it on a client profile. Prevents typos, unowned
 * project names, and cross-tenant impersonation via the linking field.
 */
async function assertVercelProjectExists(projectName: string): Promise<{ name: string; id: string }> {
  const token = process.env.VERCEL_API_TOKEN;
  if (!token) throw new Error("Vercel is not connected on the server (missing VERCEL_API_TOKEN).");
  const team = process.env.VERCEL_TEAM_ID;
  const url = new URL(`https://api.vercel.com/v9/projects/${encodeURIComponent(projectName)}`);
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

/* -----------------------------------------------------------------
 * Users listing & CRUD
 * ----------------------------------------------------------------- */

export const listAllUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [profilesRes, rolesRes, authRes] = await Promise.all([
      supabaseAdmin.from("profiles").select("*").order("created_at", { ascending: false }),
      supabaseAdmin.from("user_roles").select("*"),
      supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 }),
    ]);
    const profiles = profilesRes.data ?? [];
    const roles = rolesRes.data ?? [];
    const authUsers = authRes.data?.users ?? [];
    return {
      users: profiles.map((p) => {
        const a = authUsers.find((u) => u.id === p.id);
        const role = roles.find((r) => r.user_id === p.id)?.role ?? "client";
        return {
          id: p.id,
          email: a?.email ?? null,
          full_name: p.full_name,
          company: p.company,
          client_domain: p.client_domain,
          vercel_project_name: p.vercel_project_name,
          plan_label: p.plan_label,
          monthly_amount_cents: p.monthly_amount_cents,
          currency: p.currency,
          billing_start_date: p.billing_start_date,
          next_billing_date: p.next_billing_date,
          billing_status: p.billing_status,
          card_last4: p.card_last4,
          card_brand: p.card_brand,
          is_active: p.is_active,
          phone: p.phone,
          whatsapp: (p as { whatsapp?: string | null }).whatsapp ?? null,
          role,
          created_at: p.created_at,
          last_sign_in_at: a?.last_sign_in_at ?? null,
        };
      }),
    };
  });

export const createClientAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: {
    domain: string;
    password: string;
    full_name: string;
    company?: string;
    phone?: string;
    whatsapp?: string;
    vercel_project_name?: string;
    plan_label?: string;
    monthly_amount_cents?: number;
    currency?: string;
    billing_start_date?: string | null;
  }) =>
    z.object({
      domain: z.string().min(3),
      password: z.string().min(8),
      full_name: z.string().min(1),
      company: z.string().optional(),
      phone: z.string().optional(),
      whatsapp: z.string().optional(),
      vercel_project_name: z.string().optional(),
      plan_label: z.string().optional(),
      monthly_amount_cents: z.number().int().nonnegative().optional(),
      currency: z.string().length(3).optional(),
      billing_start_date: z.string().nullable().optional(),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const domain = sanitizeDomain(data.domain);
    const suffix = process.env.CLIENT_EMAIL_DOMAIN || "clients.issvisionhub.online";
    const email = emailFromDomain(domain, suffix);

    // Validate Vercel link BEFORE creating any auth/profile rows so a bad
    // slug is rejected up front and never persisted on a client profile.
    let canonicalVercelName: string | null = null;
    if (data.vercel_project_name && data.vercel_project_name.trim()) {
      const proj = await assertVercelProjectExists(data.vercel_project_name.trim());
      canonicalVercelName = proj.name;
    }

    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.full_name, company: data.company ?? "", client_domain: domain, role: "client", admin_provisioned: true },
    });
    if (error) throw new Error(error.message);
    await supabaseAdmin.from("profiles").update({
      phone: data.phone ?? null,
      whatsapp: data.whatsapp ?? null,
      vercel_project_name: canonicalVercelName,
      plan_label: data.plan_label ?? null,
      monthly_amount_cents: data.monthly_amount_cents ?? null,
      currency: data.currency ?? "PKR",
      billing_start_date: data.billing_start_date ?? null,
      next_billing_date: data.billing_start_date ?? null,
    } as never).eq("id", created.user!.id);
    return { id: created.user!.id, email, domain };
  });

export const createAdminAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { email: string; password: string; full_name: string }) =>
    z.object({ email: z.string().email(), password: z.string().min(8), full_name: z.string().min(1) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email, password: data.password, email_confirm: true,
      user_metadata: { full_name: data.full_name, role: "admin", admin_provisioned: true },
    });
    if (error) throw new Error(error.message);
    // Elevate role (trigger installs 'client' by default).
    await supabaseAdmin.from("user_roles").delete().eq("user_id", created.user!.id);
    await supabaseAdmin.from("user_roles").insert({ user_id: created.user!.id, role: "admin" });
    return { id: created.user!.id, email: data.email };
  });

export const updateClientBilling = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: {
    user_id: string;
    full_name?: string;
    company?: string | null;
    phone?: string | null;
    whatsapp?: string | null;
    vercel_project_name?: string | null;
    plan_label?: string | null;
    monthly_amount_cents?: number | null;
    currency?: string | null;
    billing_start_date?: string | null;
    next_billing_date?: string | null;
    billing_status?: "active" | "past_due" | "canceled";
  }) =>
    z.object({
      user_id: z.string().uuid(),
      full_name: z.string().optional(),
      company: z.string().nullable().optional(),
      phone: z.string().nullable().optional(),
      whatsapp: z.string().nullable().optional(),
      vercel_project_name: z.string().nullable().optional(),
      plan_label: z.string().nullable().optional(),
      monthly_amount_cents: z.number().int().nonnegative().nullable().optional(),
      currency: z.string().length(3).nullable().optional(),
      billing_start_date: z.string().nullable().optional(),
      next_billing_date: z.string().nullable().optional(),
      billing_status: z.enum(["active", "past_due", "canceled"]).optional(),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const patch: Record<string, unknown> = {};
    for (const k of ["full_name","company","phone","whatsapp","vercel_project_name","plan_label","monthly_amount_cents","currency","billing_start_date","next_billing_date","billing_status"] as const) {
      if (k in data && data[k] !== undefined) patch[k] = data[k];
    }
    // If admin is changing the linked Vercel project, verify it exists first.
    if (typeof patch.vercel_project_name === "string" && patch.vercel_project_name.trim()) {
      const proj = await assertVercelProjectExists((patch.vercel_project_name as string).trim());
      patch.vercel_project_name = proj.name;
    }
    const { error } = await supabaseAdmin.from("profiles").update(patch as never).eq("id", data.user_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** Admin-only: pre-flight check a Vercel project name from the UI. */
export const verifyVercelProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { project_name: string }) =>
    z.object({ project_name: z.string().min(1).max(100) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const proj = await assertVercelProjectExists(data.project_name.trim());
    return { ok: true as const, id: proj.id, name: proj.name };
  });

export const setUserActive = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string; is_active: boolean }) =>
    z.object({ user_id: z.string().uuid(), is_active: z.boolean() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("profiles").update({ is_active: data.is_active }).eq("id", data.user_id);
    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.user_id, {
      ban_duration: data.is_active ? "none" : "876000h",
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const setUserRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string; role: "admin" | "client" }) =>
    z.object({ user_id: z.string().uuid(), role: z.enum(["admin", "client"]) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("user_roles").delete().eq("user_id", data.user_id);
    const { error } = await supabaseAdmin.from("user_roles").insert({ user_id: data.user_id, role: data.role });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const resetUserPassword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string; password: string }) =>
    z.object({ user_id: z.string().uuid(), password: z.string().min(8) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.user_id, { password: data.password });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteUserAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string }) => z.object({ user_id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    if (data.user_id === ctx.userId) throw new Error("You cannot delete your own admin account here.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.user_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteMyAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ctx = context as AuthCtx;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(ctx.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/* -----------------------------------------------------------------
 * Invoices — driven by monthly auto-charge (SafePay wiring pending).
 * Admin can still manually create/mark invoices while cards are set up.
 * ----------------------------------------------------------------- */

function invoiceNumber() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INV-${y}${m}-${rnd}`;
}

export const createInvoice = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string; amount: number; currency?: string; description?: string; due_date?: string | null }) =>
    z.object({
      user_id: z.string().uuid(),
      amount: z.number().positive(),
      currency: z.string().length(3).default("PKR"),
      description: z.string().max(500).optional(),
      due_date: z.string().nullable().optional(),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("invoices")
      .insert({
        user_id: data.user_id,
        invoice_number: invoiceNumber(),
        amount: data.amount,
        currency: data.currency ?? "PKR",
        description: data.description ?? null,
        due_date: data.due_date ?? null,
        status: "pending",
      }).select().single();
    if (error) throw new Error(error.message);
    return { id: row.id, invoice_number: row.invoice_number };
  });

export const setInvoiceStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { invoice_id: string; status: "pending" | "paid" | "failed" | "cancelled" }) =>
    z.object({ invoice_id: z.string().uuid(), status: z.enum(["pending", "paid", "failed", "cancelled"]) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("invoices").update({ status: data.status }).eq("id", data.invoice_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteInvoice = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { invoice_id: string }) => z.object({ invoice_id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("invoices").delete().eq("id", data.invoice_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
