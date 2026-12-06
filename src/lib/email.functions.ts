import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = {
  supabase: {
    rpc: (
      fn: string,
      args: Record<string, unknown>,
    ) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
    from: (table: string) => {
      select: (cols: string) => {
        eq: (
          col: string,
          val: string,
        ) => {
          maybeSingle: () => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
        };
      };
    };
  };
  userId: string;
};

/** Admin-only: send arbitrary branded email (welcome, credentials, etc.). */
export const sendBrandedEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    (d: {
      to: string;
      subject: string;
      title: string;
      body: string;
      ctaLabel?: string;
      ctaUrl?: string;
    }) =>
      z
        .object({
          to: z.string().email(),
          subject: z.string().min(1).max(200),
          title: z.string().min(1).max(200),
          body: z.string().min(1),
          ctaLabel: z.string().optional(),
          ctaUrl: z.string().url().optional(),
        })
        .parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as unknown as AuthCtx;
    const { data: isAdmin } = await ctx.supabase.rpc("has_role", {
      _user_id: ctx.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const notify = await import("./notify.server");
    const bodyHtml = `<div>${data.body}</div>`;
    const html = notify.brandedShell(data.title, bodyHtml, data.ctaLabel, data.ctaUrl);
    const sent = await notify.sendEmail(data.to, data.subject, html);
    return { id: sent.id };
  });

/** Admin-only: send client welcome with generated credentials. */
export const sendClientWelcome = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    (d: { to: string; portalEmail: string; password: string; domain: string; loginUrl: string }) =>
      z
        .object({
          to: z.string().email(),
          portalEmail: z.string(),
          password: z.string(),
          domain: z.string(),
          loginUrl: z.string().url(),
        })
        .parse(d),
  )
  .handler(async ({ data, context }) => {
    const ctx = context as unknown as AuthCtx;
    const { data: isAdmin } = await ctx.supabase.rpc("has_role", {
      _user_id: ctx.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const notify = await import("./notify.server");
    const inner = `
      <p style="margin:0 0 12px;">Welcome to your ISS VisionHub Hosting Portal for <strong style="color:#F8FAFC;">${data.domain}</strong>.</p>
      <p style="margin:0 0 8px;">Your login credentials:</p>
      <div style="background:#050B1F;border:1px solid #1E293B;border-radius:10px;padding:16px;font-family:'JetBrains Mono',monospace;font-size:13px;">
        <div><span style="color:#64748B;">Email:</span> ${data.portalEmail}</div>
        <div style="margin-top:6px;"><span style="color:#64748B;">Password:</span> ${data.password}</div>
      </div>
      <p style="margin-top:16px;font-size:13px;color:#94A3B8;">Please change your password after signing in.</p>`;
    const html = notify.brandedShell("Your portal is ready", inner, "Sign in", data.loginUrl);
    const sent = await notify.sendEmail(data.to, "Your ISS VisionHub Portal is ready", html);
    return { id: sent.id };
  });

/** Admin-only: send a real test email to the signed-in admin. */
export const sendTestEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ctx = context as unknown as AuthCtx;
    const { data: isAdmin } = await ctx.supabase.rpc("has_role", {
      _user_id: ctx.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");
    const { data: profile, error: profileError } = await ctx.supabase
      .from("profiles")
      .select("email,full_name")
      .eq("id", ctx.userId)
      .maybeSingle();
    if (profileError) throw new Error(profileError.message);
    const to =
      (profile as { email?: string | null; full_name?: string | null } | null)?.email ||
      process.env.DEFAULT_ADMIN_EMAIL;
    if (!to) throw new Error("No admin email is available for the test.");
    const name =
      (profile as { email?: string | null; full_name?: string | null } | null)?.full_name ||
      "Admin";
    const notify = await import("./notify.server");
    const inner = `<p style="margin:0 0 10px;">Hi ${name}, ISS VisionHub Email Service can now send branded transactional emails.</p><p style="margin:0;">Invoice, payment-submitted, and payment-status emails will use this same sender and styling.</p>`;
    const html = notify.brandedShell(
      "ISS VisionHub email test successful",
      inner,
      "Open portal",
      "https://hosting.issvisionhub.online/admin",
    );
    const sent = await notify.sendEmail(to, "ISS VisionHub email test", html);
    return { id: sent.id };
  });
