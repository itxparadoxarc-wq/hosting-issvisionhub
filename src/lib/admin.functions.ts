import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = { supabase: { rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }> }; userId: string };

async function requireAdmin(context: unknown) {
  const ctx = context as AuthCtx;
  const { data, error } = await ctx.supabase.rpc("has_role", {
    _user_id: ctx.userId,
    _role: "admin",
  });
  if (error) throw new Error(error.message ?? "Role check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

function sanitizeDomain(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "")
    .replace(/\s+/g, "");
}
function emailFromDomain(domain: string, suffix: string) {
  const local = domain.replace(/[^a-z0-9.-]/g, "-");
  return `${local}@${suffix}`;
}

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
          is_active: p.is_active,
          role,
          created_at: p.created_at,
          last_sign_in_at: a?.last_sign_in_at ?? null,
          banned_until: (a as { banned_until?: string })?.banned_until ?? null,
        };
      }),
    };
  });

export const createClientAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { domain: string; password: string; full_name: string; company?: string }) =>
    z
      .object({
        domain: z.string().min(3),
        password: z.string().min(8),
        full_name: z.string().min(1),
        company: z.string().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const domain = sanitizeDomain(data.domain);
    const suffix = process.env.CLIENT_EMAIL_DOMAIN || "clients.issvisionhub.online";
    const email = emailFromDomain(domain, suffix);
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: data.password,
      email_confirm: true,
      user_metadata: {
        full_name: data.full_name,
        company: data.company ?? "",
        client_domain: domain,
        role: "client",
      },
    });
    if (error) throw new Error(error.message);
    return { id: created.user!.id, email, domain };
  });

export const createAdminAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { email: string; password: string; full_name: string }) =>
    z
      .object({
        email: z.string().email(),
        password: z.string().min(8),
        full_name: z.string().min(1),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.full_name, role: "admin" },
    });
    if (error) throw new Error(error.message);
    return { id: created.user!.id, email: data.email };
  });

export const setUserActive = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { user_id: string; is_active: boolean }) =>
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
  .inputValidator((d: { user_id: string; role: "admin" | "client" }) =>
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
  .inputValidator((d: { user_id: string; password: string }) =>
    z.object({ user_id: z.string().uuid(), password: z.string().min(8) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.user_id, {
      password: data.password,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteUserAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { user_id: string }) => z.object({ user_id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    if (data.user_id === ctx.userId) throw new Error("You cannot delete your own admin account here.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(data.user_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const broadcastNotification = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { title: string; body: string }) =>
    z.object({ title: z.string().min(1).max(160), body: z.string().min(1).max(2000) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin
      .from("broadcasts")
      .insert({ title: data.title, body: data.body, created_by: ctx.userId });
    const { data: users } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 500 });
    const rows = (users?.users ?? []).map((u) => ({
      user_id: u.id,
      title: data.title,
      body: data.body,
      type: "info",
    }));
    if (rows.length) await supabaseAdmin.from("notifications").insert(rows);
    return { ok: true, delivered: rows.length };
  });

/** Self-delete for the currently signed-in user. */
export const deleteMyAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ctx = context as AuthCtx;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(ctx.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/* ============================================================
 * Manual invoicing (Option A: no card processor)
 * ============================================================ */

function invoiceNumber() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INV-${y}${m}-${rnd}`;
}

export const createInvoice = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: {
    user_id: string;
    amount: number;
    currency?: string;
    description?: string;
    plan_slug?: string;
    due_date?: string | null;
    period_start?: string | null;
    period_end?: string | null;
  }) =>
    z
      .object({
        user_id: z.string().uuid(),
        amount: z.number().positive(),
        currency: z.string().min(3).max(3).default("USD"),
        description: z.string().max(500).optional(),
        plan_slug: z.string().max(64).optional(),
        due_date: z.string().nullable().optional(),
        period_start: z.string().nullable().optional(),
        period_end: z.string().nullable().optional(),
      })
      .parse(d),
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
        currency: data.currency ?? "USD",
        description: data.description ?? null,
        plan_slug: data.plan_slug ?? null,
        due_date: data.due_date ?? null,
        period_start: data.period_start ?? null,
        period_end: data.period_end ?? null,
        status: "pending",
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    await supabaseAdmin.from("notifications").insert({
      user_id: data.user_id,
      title: `New invoice ${row.invoice_number}`,
      body: `An invoice for ${row.currency} ${Number(row.amount).toFixed(2)} was created. Please review the payment instructions in your billing page.`,
      type: "billing",
    });
    return { id: row.id, invoice_number: row.invoice_number };
  });

export const setInvoiceStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { invoice_id: string; status: "pending" | "submitted" | "paid" | "overdue" | "cancelled" }) =>
    z
      .object({
        invoice_id: z.string().uuid(),
        status: z.enum(["pending", "submitted", "paid", "overdue", "cancelled"]),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("invoices")
      .update({ status: data.status })
      .eq("id", data.invoice_id)
      .select("user_id, invoice_number, amount, currency")
      .single();
    if (error) throw new Error(error.message);
    if (data.status === "paid") {
      await supabaseAdmin.from("notifications").insert({
        user_id: row.user_id,
        title: `Payment received for ${row.invoice_number}`,
        body: `Thank you — we confirmed your payment of ${row.currency} ${Number(row.amount).toFixed(2)}.`,
        type: "billing",
      });
    }
    return { ok: true };
  });

export const deleteInvoice = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { invoice_id: string }) =>
    z.object({ invoice_id: z.string().uuid() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("invoices").delete().eq("id", data.invoice_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** Client submits a manual payment claim on their invoice. */
export const submitInvoicePayment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { invoice_id: string; payment_method: string; payment_reference: string; payment_note?: string }) =>
    z
      .object({
        invoice_id: z.string().uuid(),
        payment_method: z.string().min(1).max(64),
        payment_reference: z.string().min(1).max(200),
        payment_note: z.string().max(1000).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inv, error: fetchErr } = await supabaseAdmin
      .from("invoices")
      .select("id, user_id, invoice_number, amount, currency, status")
      .eq("id", data.invoice_id)
      .single();
    if (fetchErr) throw new Error(fetchErr.message);
    if (inv.user_id !== ctx.userId) throw new Error("Forbidden");
    if (inv.status === "paid") throw new Error("Invoice is already marked paid.");
    const { error } = await supabaseAdmin
      .from("invoices")
      .update({
        status: "submitted",
        payment_method: data.payment_method,
        payment_reference: data.payment_reference,
        payment_note: data.payment_note ?? null,
        submitted_at: new Date().toISOString(),
      })
      .eq("id", data.invoice_id);
    if (error) throw new Error(error.message);
    // Notify all admins
    const { data: admins } = await supabaseAdmin.from("user_roles").select("user_id").eq("role", "admin");
    if (admins?.length) {
      await supabaseAdmin.from("notifications").insert(
        admins.map((a) => ({
          user_id: a.user_id,
          title: `Payment submitted for ${inv.invoice_number}`,
          body: `A client submitted a payment claim via ${data.payment_method}. Reference: ${data.payment_reference}. Please verify and mark as paid.`,
          type: "billing",
        })),
      );
    }
    return { ok: true };
  });

/* ============================================================
 * Payment methods (admin-managed, shown to clients)
 * ============================================================ */

export const upsertPaymentMethod = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: {
    id?: string;
    label: string;
    method_type: string;
    details: string;
    instructions?: string;
    is_active: boolean;
    sort_order?: number;
  }) =>
    z
      .object({
        id: z.string().uuid().optional(),
        label: z.string().min(1).max(120),
        method_type: z.string().min(1).max(40),
        details: z.string().min(1).max(2000),
        instructions: z.string().max(2000).optional(),
        is_active: z.boolean(),
        sort_order: z.number().int().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (data.id) {
      const { error } = await supabaseAdmin
        .from("payment_methods")
        .update({
          label: data.label,
          method_type: data.method_type,
          details: data.details,
          instructions: data.instructions ?? null,
          is_active: data.is_active,
          sort_order: data.sort_order ?? 0,
        })
        .eq("id", data.id);
      if (error) throw new Error(error.message);
    } else {
      const { error } = await supabaseAdmin.from("payment_methods").insert({
        label: data.label,
        method_type: data.method_type,
        details: data.details,
        instructions: data.instructions ?? null,
        is_active: data.is_active,
        sort_order: data.sort_order ?? 0,
      });
      if (error) throw new Error(error.message);
    }
    return { ok: true };
  });

export const deletePaymentMethod = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("payment_methods").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
