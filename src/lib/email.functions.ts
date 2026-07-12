import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = {
  supabase: {
    rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
    from: (table: string) => any;
  };
  userId: string;
};

/** Admin-only: send arbitrary branded email (welcome, credentials, etc.). */
export const sendBrandedEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { to: string; subject: string; title: string; body: string; ctaLabel?: string; ctaUrl?: string }) =>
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
    const ctx = context as AuthCtx;
    const { data: isAdmin } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");
    const key = process.env.RESEND_API_KEY_CURRENT || process.env.RESEND_API_KEY_OVERRIDE || process.env.RESEND_API_KEY;
    if (!key) throw new Error("RESEND_API_KEY not configured");
    const cta = data.ctaLabel && data.ctaUrl ? { label: data.ctaLabel, url: data.ctaUrl } : undefined;
    const html = `<!doctype html><html><body style="margin:0;background:#050B1F;font-family:Inter,Arial,sans-serif;color:#E6EEF8;"><div style="max-width:560px;margin:0 auto;padding:32px 24px;"><div style="text-align:center;margin-bottom:24px;"><span style="font-family:'Space Grotesk',Arial,sans-serif;font-size:20px;font-weight:700;background:linear-gradient(135deg,#38BDF8,#34D399);-webkit-background-clip:text;color:transparent;">ISS VisionHub</span></div><div style="background:#0B1530;border:1px solid #1E293B;border-radius:16px;padding:32px;"><h1 style="font-family:'Space Grotesk',Arial,sans-serif;font-size:22px;margin:0 0 16px;color:#F8FAFC;">${data.title}</h1><div style="font-size:15px;line-height:1.6;color:#CBD5E1;">${data.body}</div>${cta ? `<div style="margin-top:24px;"><a href="${cta.url}" style="display:inline-block;background:linear-gradient(135deg,#38BDF8,#34D399);color:#050B1F;font-weight:600;padding:12px 20px;border-radius:10px;text-decoration:none;">${cta.label}</a></div>` : ""}</div><p style="text-align:center;margin-top:24px;font-size:12px;color:#64748B;">© ISS VisionHub — Turning Vision into Success</p></div></body></html>`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "ISSVisionHub/1.0 (+https://issvisionhub.online)",
      },
      body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL || "ISS VisionHub Security <security@issvisionhub.online>", to: [data.to], subject: data.subject, html }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 500)}`);
    return (await res.json()) as { id: string };
  });

/** Admin-only: send client welcome with generated credentials. */
export const sendClientWelcome = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: { to: string; portalEmail: string; password: string; domain: string; loginUrl: string }) =>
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
    const ctx = context as AuthCtx;
    const { data: isAdmin } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");
    const key = process.env.RESEND_API_KEY_CURRENT || process.env.RESEND_API_KEY_OVERRIDE || process.env.RESEND_API_KEY;
    if (!key) throw new Error("RESEND_API_KEY not configured");
    const body = `
      <p>Welcome to your ISS VisionHub Hosting Portal for <strong>${data.domain}</strong>.</p>
      <p>Your login credentials:</p>
      <div style="background:#050B1F;border:1px solid #1E293B;border-radius:10px;padding:16px;font-family:'JetBrains Mono',monospace;font-size:13px;">
        <div><span style="color:#64748B;">Email:</span> ${data.portalEmail}</div>
        <div style="margin-top:6px;"><span style="color:#64748B;">Password:</span> ${data.password}</div>
      </div>
      <p style="margin-top:16px;">Please change your password after signing in.</p>`;
    const html = `<!doctype html><html><body style="margin:0;background:#050B1F;font-family:Inter,Arial,sans-serif;color:#E6EEF8;"><div style="max-width:560px;margin:0 auto;padding:32px 24px;"><div style="text-align:center;margin-bottom:24px;"><span style="font-family:'Space Grotesk',Arial,sans-serif;font-size:20px;font-weight:700;background:linear-gradient(135deg,#38BDF8,#34D399);-webkit-background-clip:text;color:transparent;">ISS VisionHub</span></div><div style="background:#0B1530;border:1px solid #1E293B;border-radius:16px;padding:32px;"><h1 style="font-family:'Space Grotesk',Arial,sans-serif;font-size:22px;margin:0 0 16px;color:#F8FAFC;">Your portal is ready</h1><div style="font-size:15px;line-height:1.6;color:#CBD5E1;">${body}</div><div style="margin-top:24px;"><a href="${data.loginUrl}" style="display:inline-block;background:linear-gradient(135deg,#38BDF8,#34D399);color:#050B1F;font-weight:600;padding:12px 20px;border-radius:10px;text-decoration:none;">Sign in</a></div></div><p style="text-align:center;margin-top:24px;font-size:12px;color:#64748B;">© ISS VisionHub — Turning Vision into Success</p></div></body></html>`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "ISSVisionHub/1.0 (+https://issvisionhub.online)",
      },
      body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL || "ISS VisionHub Security <security@issvisionhub.online>", to: [data.to], subject: "Your ISS VisionHub Portal is ready", html }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 500)}`);
    return (await res.json()) as { id: string };
  });

/** Admin-only: send a real test email to the signed-in admin. */
export const sendResendTestEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const ctx = context as AuthCtx;
    const { data: isAdmin } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");
    const { data: profile, error: profileError } = await ctx.supabase
      .from("profiles")
      .select("email,full_name")
      .eq("id", ctx.userId)
      .maybeSingle();
    if (profileError) throw new Error(profileError.message);
    const to = (profile as { email?: string | null; full_name?: string | null } | null)?.email || process.env.DEFAULT_ADMIN_EMAIL;
    if (!to) throw new Error("No admin email is available for the test.");
    const key = process.env.RESEND_API_KEY_CURRENT || process.env.RESEND_API_KEY_OVERRIDE || process.env.RESEND_API_KEY;
    if (!key) throw new Error("RESEND_API_KEY not configured");
    const name = (profile as { email?: string | null; full_name?: string | null } | null)?.full_name || "Admin";
    const html = `<!doctype html><html><body style="margin:0;background:#050B1F;font-family:Inter,Arial,sans-serif;color:#E6EEF8;"><div style="max-width:560px;margin:0 auto;padding:32px 24px;"><div style="text-align:center;margin-bottom:24px;"><span style="font-family:'Space Grotesk',Arial,sans-serif;font-size:20px;font-weight:700;background:linear-gradient(135deg,#38BDF8,#34D399);-webkit-background-clip:text;color:transparent;">ISS VisionHub</span></div><div style="background:#0B1530;border:1px solid #1E293B;border-radius:16px;padding:32px;"><h1 style="font-family:'Space Grotesk',Arial,sans-serif;font-size:22px;margin:0 0 16px;color:#F8FAFC;">Resend email test successful</h1><div style="font-size:15px;line-height:1.6;color:#CBD5E1;"><p>Hi ${name}, ISS VisionHub can now send branded emails through Resend.</p><p>Invoice, payment-submitted, and payment-status emails will use the same sender.</p></div></div><p style="text-align:center;margin-top:24px;font-size:12px;color:#64748B;">© ISS VisionHub — Turning Vision into Success</p></div></body></html>`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "ISSVisionHub/1.0 (+https://issvisionhub.online)",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "ISS VisionHub Security <security@issvisionhub.online>",
        to: [to],
        subject: "ISS VisionHub email test",
        html,
      }),
    });
    const body = await res.text();
    if (!res.ok) throw new Error(`Resend ${res.status}: ${body.slice(0, 500)}`);
    return body ? JSON.parse(body) as { id?: string } : { id: undefined };
  });
