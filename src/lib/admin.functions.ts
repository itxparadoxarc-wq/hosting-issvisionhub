import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { emailFromDomain, invoiceNumber, requireAdmin, sanitizeDomain, type AuthCtx } from "./admin.server";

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
    email?: string;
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
      email: z.string().email().optional(),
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
    const email = data.email?.trim().toLowerCase() || emailFromDomain(domain, suffix);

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
        vercel_project_name: null,
        plan_label: data.plan_label ?? null,
        monthly_amount_cents: data.monthly_amount_cents ?? null,
        currency: data.currency ?? "PKR",
        billing_start_date: data.billing_start_date ?? null,
      })
      .select("id, code, role, expires_at")
      .single();
    if (error) throw new Error(error.message);
    try {
      const notify = await import("./notify.server");
      const t = notify.emailActivationCode({ role: "client", email, code: row.code, full_name: data.full_name, domain });
      await notify.sendResend(email, t.subject, t.html);
      const admins = await notify.adminEmails(ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0]);
      if (admins.length) {
        await notify.sendResend(admins, `Client access prepared — ${domain}`, t.html);
      }
    } catch (e) {
      console.error("[createClientAccount] email error", (e as Error).message);
      throw new Error(`Activation code created, but email delivery failed: ${(e as Error).message}`);
    }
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
    try {
      const notify = await import("./notify.server");
      const t = notify.emailActivationCode({ role: "admin", email: data.email, code: row.code, full_name: data.full_name });
      await notify.sendResend(data.email, t.subject, t.html);
      const admins = await notify.adminEmails(ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0]);
      if (admins.length) await notify.sendResend(admins, `Admin access prepared — ${data.email}`, t.html);
    } catch (e) {
      console.error("[createAdminAccount] email error", (e as Error).message);
      throw new Error(`Activation code created, but email delivery failed: ${(e as Error).message}`);
    }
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
    // Legacy provider field is never shown to clients; keep it nullable only.
    if (typeof patch.vercel_project_name === "string") {
      patch.vercel_project_name = null;
    }
    const { error } = await ctx.supabase.from("profiles").update(patch as never).eq("id", data.user_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });


/** Legacy no-op kept so older bundles do not crash. */
export const verifyVercelProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { project_name: string }) =>
    z.object({ project_name: z.string().min(1).max(100) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context as AuthCtx);
    return { ok: true as const, id: "manual", name: sanitizeDomain(data.project_name.trim()) };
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

    // Branded emails — client + admins. Never swallow delivery failures; admins need to know immediately.
    const emailReceipts: Array<{ kind: "client" | "admin"; id?: string; recipients: string[] }> = [];
    try {
      const notify = await import("./notify.server");
      const client = (clientProfile as { email?: string | null; full_name?: string | null; client_domain?: string | null } | null) ?? {};
      const invLike = { invoice_number: row.invoice_number, amount: data.amount, currency, description: data.description ?? null, due_date: data.due_date ?? null };
      if (client.email) {
        const t = notify.emailInvoiceCreated(invLike, client);
        const sent = await notify.sendResend(client.email, t.subject, t.html);
        emailReceipts.push({ kind: "client", id: sent.id, recipients: sent.recipients });
      }
      const admins = await notify.adminEmails(ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0]);
      if (admins.length) {
        const t = notify.emailNewInvoiceToAdmin(invLike, client);
        const sent = await notify.sendResend(admins, t.subject, t.html);
        emailReceipts.push({ kind: "admin", id: sent.id, recipients: sent.recipients });
      }
    } catch (e) {
      console.error("[createInvoice] email error", (e as Error).message);
      throw new Error(`Invoice created, but email delivery failed: ${(e as Error).message}`);
    }

    return { id: row.id, invoice_number: row.invoice_number, emailReceipts };
  });

export const setInvoiceStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { invoice_id: string; status: "pending" | "paid" | "failed" | "cancelled" }) =>
    z.object({ invoice_id: z.string().uuid(), status: z.enum(["pending", "paid", "failed", "cancelled"]) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as AuthCtx;
    await requireAdmin(ctx);
    const { data: updated, error } = await ctx.supabase.from("invoices").update({ status: data.status }).eq("id", data.invoice_id).select("*").maybeSingle();
    if (error) throw new Error(error.message);
    const emailReceipts: Array<{ kind: "client" | "admin"; id?: string; recipients: string[] }> = [];
    if (updated) {
      const { data: client } = await ctx.supabase.from("profiles").select("email,full_name,client_domain").eq("id", updated.user_id).maybeSingle();
      // In-app notification for client
      const label = data.status === "paid" ? "Payment confirmed" : data.status === "failed" ? "Payment failed" : data.status === "cancelled" ? "Invoice cancelled" : "Invoice updated";
      await ctx.supabase.from("notifications").insert({
        user_id: updated.user_id,
        type: "invoice",
        title: `${label} — ${updated.invoice_number}`,
        body: `${updated.currency} ${Number(updated.amount).toLocaleString()}`,
        link: "/billing",
      });
      try {
        const notify = await import("./notify.server");
        const c = (client ?? {}) as { email?: string | null; full_name?: string | null; client_domain?: string | null };
        if (c.email) {
          const t = data.status === "paid" ? notify.emailInvoicePaid(updated, c)
                  : data.status === "failed" ? notify.emailInvoiceFailed(updated, c)
                  : data.status === "cancelled" ? notify.emailInvoiceCancelled(updated, c)
                  : null;
          if (t) {
            const sent = await notify.sendResend(c.email, t.subject, t.html);
            emailReceipts.push({ kind: "client", id: sent.id, recipients: sent.recipients });
          }
        }
        if (data.status === "paid" || data.status === "failed" || data.status === "cancelled") {
          const admins = await notify.adminEmails(ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0]);
          if (admins.length) {
            const adminTemplate = notify.emailInvoiceStatusToAdmin(updated, c, data.status);
            const sent = await notify.sendResend(admins, adminTemplate.subject, adminTemplate.html);
            emailReceipts.push({ kind: "admin", id: sent.id, recipients: sent.recipients });
          }
        }
      } catch (e) {
        console.error("[setInvoiceStatus] email error", (e as Error).message);
        throw new Error(`Status updated, but email delivery failed: ${(e as Error).message}`);
      }
    }
    return { ok: true, emailReceipts };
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

    // Branded emails to client + admins
    try {
      const notify = await import("./notify.server");
      const { data: client } = await ctx.supabase.from("profiles").select("email,full_name,client_domain").eq("id", ctx.userId).maybeSingle();
      const c = (client ?? {}) as { email?: string | null; full_name?: string | null; client_domain?: string | null };
      const invLike = { ...inv, payment_method: data.payment_method, payment_reference: data.payment_reference };
      if (c.email) {
        const t = notify.emailPaymentSubmittedToClient(invLike, c);
        await notify.sendResend(c.email, t.subject, t.html);
      }
      const adminList = await notify.adminEmails(ctx.supabase as unknown as Parameters<typeof notify.adminEmails>[0]);
      if (adminList.length) {
        const t = notify.emailPaymentSubmittedToAdmin(invLike, c);
        await notify.sendResend(adminList, t.subject, t.html);
      }
    } catch (e) {
      console.error("[submitPaymentProof] email error", (e as Error).message);
      throw new Error(`Payment proof saved, but email delivery failed: ${(e as Error).message}`);
    }

    return { ok: true };
  });
