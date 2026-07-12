import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertVercelProjectExists, emailFromDomain, invoiceNumber, requireAdmin, sanitizeDomain, type AuthCtx } from "./admin.server";

type ProfileRow = {
  id: string;
  email?: string | null;
  full_name: string | null;
  company: string | null;
  client_domain: string | null;
  vercel_project_name: string | null;
  plan_label: string | null;
  monthly_amount_cents: number | null;
  currency: string | null;
  billing_start_date: string | null;
  next_billing_date: string | null;
  billing_status: string | null;
  card_last4: string | null;
  card_brand: string | null;
  is_active: boolean;
  phone: string | null;
  whatsapp?: string | null;
  created_at: string;
};

type RoleRow = { user_id: string; role: "admin" | "client" };

/* -----------------------------------------------------------------
 * Users listing & CRUD
 * ----------------------------------------------------------------- */

export const listAllUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const [profilesRes, rolesRes] = await Promise.all([
      ctx.supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      ctx.supabase.from("user_roles").select("*"),
    ]);
    if (profilesRes.error) throw new Error(profilesRes.error.message);
    if (rolesRes.error) throw new Error(rolesRes.error.message);
    const profiles = (profilesRes.data ?? []) as ProfileRow[];
    const roles = (rolesRes.data ?? []) as RoleRow[];
    return {
      users: profiles.map((p) => {
        const role = roles.find((r) => r.user_id === p.id)?.role ?? "client";
        return {
          id: p.id,
          email: (p as { email?: string | null }).email ?? null,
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
          last_sign_in_at: null,
        };
      }),
    };
  });

export const createClientAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: {
    domain: string;
    password?: string;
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
      password: z.string().min(8).optional(),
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
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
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

    const alpha = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    const bytes = new Uint32Array(12);
    crypto.getRandomValues(bytes);
    let code = "";
    for (let i = 0; i < 12; i++) {
      code += alpha[bytes[i] % alpha.length];
      if (i === 3 || i === 7) code += "-";
    }

    const { data: row, error } = await ctx.supabase
      .from("access_codes")
      .insert({
        code,
        role: "client",
        notes: `Prepared client activation for ${domain}`,
        created_by: ctx.userId,
        email,
        full_name: data.full_name,
        company: data.company ?? null,
        phone: data.phone ?? null,
        whatsapp: data.whatsapp ?? null,
        client_domain: domain,
        vercel_project_name: canonicalVercelName,
        plan_label: data.plan_label ?? null,
        monthly_amount_cents: data.monthly_amount_cents ?? null,
        currency: data.currency ?? "PKR",
        billing_start_date: data.billing_start_date ?? null,
      })
      .select("id, code, role, expires_at")
      .single();
    if (error) throw new Error(error.message);
    return { id: row.id, email, domain, code: row.code, role: row.role, expires_at: row.expires_at };
  });

export const createAdminAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { email: string; password?: string; full_name: string }) =>
    z.object({ email: z.string().email(), password: z.string().min(8).optional(), full_name: z.string().min(1) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const alpha = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    const bytes = new Uint32Array(12);
    let code = "";
    for (let i = 0; i < 12; i++) {
      code += alpha[bytes[i] % alpha.length];
      if (i === 3 || i === 7) code += "-";
    }
    const { data: row, error } = await ctx.supabase
      .from("access_codes")
      .insert({
        code,
        role: "admin",
        notes: `Prepared admin activation for ${data.email}`,
        created_by: ctx.userId,
        email: data.email,
        full_name: data.full_name,
      })
      .select("id, code, role, expires_at")
      .single();
    if (error) throw new Error(error.message);
    return { id: row.id, email: data.email, code: row.code, role: row.role, expires_at: row.expires_at };
  });

export const updateClientBilling = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: {
    user_id: string;
    full_name?: string;
    company?: string | null;
    phone?: string | null;
    whatsapp?: string | null;
    client_domain?: string | null;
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
      client_domain: z.string().nullable().optional(),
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
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const patch: Record<string, unknown> = {};
    for (const k of ["full_name","company","phone","whatsapp","client_domain","vercel_project_name","plan_label","monthly_amount_cents","currency","billing_start_date","next_billing_date","billing_status"] as const) {
      if (k in data && data[k] !== undefined) patch[k] = data[k];
    }
    if (typeof patch.client_domain === "string") {
      patch.client_domain = sanitizeDomain(patch.client_domain);
      if (!patch.client_domain) patch.client_domain = null;
    }
    // If admin is changing the linked Vercel project, verify it exists first.
    if (typeof patch.vercel_project_name === "string" && patch.vercel_project_name.trim()) {
      const proj = await assertVercelProjectExists((patch.vercel_project_name as string).trim());
      patch.vercel_project_name = proj.name;
    } else if (patch.vercel_project_name === "") {
      patch.vercel_project_name = null;
    }
    const { error } = await ctx.supabase.from("profiles").update(patch as never).eq("id", data.user_id);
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
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    if (data.user_id === ctx.userId && !data.is_active) throw new Error("You cannot disable your own admin account.");
    const { error } = await ctx.supabase.from("profiles").update({ is_active: data.is_active }).eq("id", data.user_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const setUserRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string; role: "admin" | "client" }) =>
    z.object({ user_id: z.string().uuid(), role: z.enum(["admin", "client"]) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    if (data.user_id === ctx.userId && data.role !== "admin") throw new Error("You cannot remove your own admin role.");
    await ctx.supabase.from("user_roles").delete().eq("user_id", data.user_id);
    const { error } = await ctx.supabase.from("user_roles").insert({ user_id: data.user_id, role: data.role });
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
    void data;
    throw new Error("Direct password resets are disabled in Vercel-safe mode. Ask the user to use the password reset link on the sign-in page.");
  });

export const deleteUserAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { user_id: string }) => z.object({ user_id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    if (data.user_id === ctx.userId) throw new Error("You cannot delete your own admin account here.");
    await ctx.supabase.from("user_roles").delete().eq("user_id", data.user_id);
    const { error } = await ctx.supabase.from("profiles").delete().eq("id", data.user_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteMyAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ctx = context as AuthCtx;
    const { error } = await ctx.supabase.from("profiles").update({ is_active: false }).eq("id", ctx.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/* -----------------------------------------------------------------
 * Invoices — driven by monthly auto-charge (SafePay wiring pending).
 * Admin can still manually create/mark invoices while cards are set up.
 * ----------------------------------------------------------------- */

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
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const currency = data.currency ?? "PKR";
    const { data: row, error } = await ctx.supabase
      .from("invoices")
      .insert({
        user_id: data.user_id,
        invoice_number: invoiceNumber(),
        amount: data.amount,
        currency,
        description: data.description ?? null,
        due_date: data.due_date ?? null,
        status: "pending",
      }).select().single();
    if (error) throw new Error(error.message);

    // Fetch the client so we can notify + email them.
    const { data: clientProfile } = await ctx.supabase
      .from("profiles")
      .select("id,email,full_name,client_domain")
      .eq("id", data.user_id)
      .maybeSingle();

    const amountLabel = `${currency} ${Number(data.amount).toLocaleString()}`;
    const dueLabel = data.due_date ? new Date(data.due_date).toLocaleDateString() : null;

    // In-app notification (RLS allows admin to insert for any user).
    await ctx.supabase.from("notifications").insert({
      user_id: data.user_id,
      type: "invoice",
      title: `New invoice — ${amountLabel}`,
      body: `${data.description ?? "Monthly hosting"}${dueLabel ? ` · Due ${dueLabel}` : ""}. Invoice ${row.invoice_number}.`,
      link: "/billing",
    });

    // Branded email via Resend — fire and forget so failures don't block invoice creation.
    const resendKey = process.env.RESEND_API_KEY;
    const clientEmail = (clientProfile as { email?: string | null } | null)?.email ?? null;
    if (resendKey && clientEmail) {
      const siteOrigin = process.env.PUBLIC_APP_URL || "https://hosting.issvisionhub.online";
      const html = `<!doctype html><html><body style="margin:0;background:#050B1F;font-family:Inter,Arial,sans-serif;color:#E6EEF8;"><div style="max-width:560px;margin:0 auto;padding:32px 24px;"><div style="text-align:center;margin-bottom:24px;"><span style="font-family:'Space Grotesk',Arial,sans-serif;font-size:20px;font-weight:700;background:linear-gradient(135deg,#38BDF8,#34D399);-webkit-background-clip:text;color:transparent;">ISS VisionHub</span></div><div style="background:#0B1530;border:1px solid #1E293B;border-radius:16px;padding:32px;"><h1 style="font-family:'Space Grotesk',Arial,sans-serif;font-size:22px;margin:0 0 12px;color:#F8FAFC;">New invoice ready</h1><p style="font-size:15px;line-height:1.6;color:#CBD5E1;margin:0 0 16px;">Hi ${clientProfile?.full_name ?? "there"}, your latest hosting invoice is ready.</p><div style="background:#050B1F;border:1px solid #1E293B;border-radius:10px;padding:16px;font-family:'JetBrains Mono',monospace;font-size:13px;color:#E6EEF8;"><div><span style="color:#64748B;">Invoice:</span> ${row.invoice_number}</div><div style="margin-top:6px;"><span style="color:#64748B;">Amount:</span> ${amountLabel}</div>${dueLabel ? `<div style="margin-top:6px;"><span style="color:#64748B;">Due:</span> ${dueLabel}</div>` : ""}${data.description ? `<div style="margin-top:6px;"><span style="color:#64748B;">For:</span> ${data.description}</div>` : ""}</div><div style="margin-top:24px;"><a href="${siteOrigin}/billing" style="display:inline-block;background:linear-gradient(135deg,#38BDF8,#34D399);color:#050B1F;font-weight:600;padding:12px 20px;border-radius:10px;text-decoration:none;">View & pay invoice</a></div><p style="margin-top:20px;font-size:13px;color:#94A3B8;">Bank / JazzCash / Easypaisa details are shown in your portal. After payment, submit the transaction reference so we can confirm it quickly.</p></div><p style="text-align:center;margin-top:24px;font-size:12px;color:#64748B;">© ISS VisionHub — Turning Vision into Success</p></div></body></html>`;
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "ISS VisionHub Billing <security@issvisionhub.online>",
            to: [clientEmail],
            subject: `New invoice ${row.invoice_number} — ${amountLabel}`,
            html,
          }),
        });
      } catch { /* swallow email errors */ }
    }

    return { id: row.id, invoice_number: row.invoice_number };
  });

export const setInvoiceStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { invoice_id: string; status: "pending" | "paid" | "failed" | "cancelled" }) =>
    z.object({ invoice_id: z.string().uuid(), status: z.enum(["pending", "paid", "failed", "cancelled"]) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const { error } = await ctx.supabase.from("invoices").update({ status: data.status }).eq("id", data.invoice_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteInvoice = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { invoice_id: string }) => z.object({ invoice_id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const { error } = await ctx.supabase.from("invoices").delete().eq("id", data.invoice_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/* Client submits payment proof for their own invoice. */
export const submitPaymentProof = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { invoice_id: string; payment_method: string; payment_reference: string; note?: string }) =>
    z.object({
      invoice_id: z.string().uuid(),
      payment_method: z.string().min(2).max(60),
      payment_reference: z.string().min(2).max(120),
      note: z.string().max(500).optional(),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    const { data: inv, error: fErr } = await ctx.supabase
      .from("invoices").select("id,user_id,invoice_number,amount,currency,description")
      .eq("id", data.invoice_id).maybeSingle();
    if (fErr || !inv) throw new Error("Invoice not found");
    if (inv.user_id !== ctx.userId) throw new Error("Forbidden");

    const { error } = await ctx.supabase.from("invoices").update({
      status: "submitted",
      payment_method: data.payment_method,
      payment_reference: data.payment_reference,
    }).eq("id", data.invoice_id);
    if (error) throw new Error(error.message);

    // Notify all admins
    const { data: admins } = await ctx.supabase.from("user_roles").select("user_id").eq("role", "admin");
    if (admins?.length) {
      await ctx.supabase.from("notifications").insert(admins.map((a: { user_id: string }) => ({
        user_id: a.user_id,
        type: "payment_submitted",
        title: `Payment submitted — ${inv.invoice_number}`,
        body: `${data.payment_method} · Ref ${data.payment_reference}${data.note ? ` — ${data.note}` : ""}`,
        link: "/admin/invoices",
      })));
    }
    return { ok: true };
  });
