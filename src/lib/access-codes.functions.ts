import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = {
  supabase: {
    rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
  };
  userId: string;
};

async function requireAdmin(context: unknown) {
  const ctx = context as AuthCtx;
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error) throw new Error(error.message ?? "Role check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

function generateCode() {
  const alpha = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint32Array(12);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < 12; i++) {
    out += alpha[bytes[i] % alpha.length];
    if (i === 3 || i === 7) out += "-";
  }
  return out; // e.g. AB3K-9QMR-XZ2P
}

export const listAccessCodes = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("access_codes")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return { codes: data ?? [] };
  });

export const createAccessCode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { role: "admin" | "client"; notes?: string; expires_in_hours?: number }) =>
    z.object({
      role: z.enum(["admin", "client"]),
      notes: z.string().max(200).optional(),
      expires_in_hours: z.number().int().positive().max(24 * 90).optional(),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const ctx = context as AuthCtx;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const expires = data.expires_in_hours
      ? new Date(Date.now() + data.expires_in_hours * 3600_000).toISOString()
      : null;
    const code = generateCode();
    const { data: row, error } = await supabaseAdmin
      .from("access_codes")
      .insert({
        code,
        role: data.role,
        notes: data.notes ?? null,
        expires_at: expires,
        created_by: ctx.userId,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { code: row.code, id: row.id, role: row.role, expires_at: row.expires_at };
  });

export const deleteAccessCode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("access_codes").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
