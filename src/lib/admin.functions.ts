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
