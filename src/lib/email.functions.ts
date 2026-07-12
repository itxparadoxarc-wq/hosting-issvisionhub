import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AuthCtx = {
  supabase: {
    rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: { message?: string } | null }>;
  };
  userId: string;
};

async function sendResend(payload: { to: string | string[]; subject: string; html: string; from?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY not configured");
  const from = payload.from || process.env.RESEND_FROM_EMAIL || "ISS Vision Hub Security <security@issvisionhub.online>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: Array.isArray(payload.to) ? payload.to : [payload.to], subject: payload.subject, html: payload.html }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Resend ${res.status}: ${text}`);
  }
  return (await res.json()) as { id: string };
}

function brandedEmail(title: string, body: string, cta?: { label: string; url: string }) {
  return `<!doctype html><html><body style="margin:0;background:#050B1F;font-family:Inter,Arial,sans-serif;color:#E6EEF8;">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px;">
    <div style="text-align:center;margin-bottom:24px;">
      <span style="font-family:'Space Grotesk',Arial,sans-serif;font-size:20px;font-weight:700;background:linear-gradient(135deg,#38BDF8,#34D399);-webkit-background-clip:text;color:transparent;">ISS Vision Hub</span>
    </div>
    <div style="background:#0B1530;border:1px solid #1E293B;border-radius:16px;padding:32px;">
      <h1 style="font-family:'Space Grotesk',Arial,sans-serif;font-size:22px;margin:0 0 16px;color:#F8FAFC;">${title}</h1>
      <div style="font-size:15px;line-height:1.6;color:#CBD5E1;">${body}</div>
      ${cta ? `<div style="margin-top:24px;"><a href="${cta.url}" style="display:inline-block;background:linear-gradient(135deg,#38BDF8,#34D399);color:#050B1F;font-weight:600;padding:12px 20px;border-radius:10px;text-decoration:none;">${cta.label}</a></div>` : ""}
    </div>
    <p style="text-align:center;margin-top:24px;font-size:12px;color:#64748B;">© ISS Vision Hub — Turning Vision into Success</p>
  </div></body></html>`;
}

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
    const cta = data.ctaLabel && data.ctaUrl ? { label: data.ctaLabel, url: data.ctaUrl } : undefined;
    return await sendResend({ to: data.to, subject: data.subject, html: brandedEmail(data.title, data.body, cta) });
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
    const body = `
      <p>Welcome to your ISS Vision Hub Hosting Portal for <strong>${data.domain}</strong>.</p>
      <p>Your login credentials:</p>
      <div style="background:#050B1F;border:1px solid #1E293B;border-radius:10px;padding:16px;font-family:'JetBrains Mono',monospace;font-size:13px;">
        <div><span style="color:#64748B;">Email:</span> ${data.portalEmail}</div>
        <div style="margin-top:6px;"><span style="color:#64748B;">Password:</span> ${data.password}</div>
      </div>
      <p style="margin-top:16px;">Please change your password after signing in.</p>`;
    return await sendResend({
      to: data.to,
      subject: "Your ISS Vision Hub Portal is ready",
      html: brandedEmail("Your portal is ready", body, { label: "Sign in", url: data.loginUrl }),
    });
  });
