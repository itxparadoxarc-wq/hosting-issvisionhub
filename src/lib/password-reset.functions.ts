import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createHash, randomBytes } from "node:crypto";

/**
 * Custom, Resend-powered password reset. Fully replaces Supabase's default
 * reset email so every message is branded from security@issvisionhub.online.
 *
 * Flow:
 *   1) Client calls requestPasswordReset({ email })  -> always returns { ok: true }
 *      (never reveals whether the email exists).
 *   2) If the email matches a user, we generate a random token, store its SHA-256
 *      in password_reset_tokens, and email the plaintext link via Resend.
 *   3) Client hits /reset-password?token=... and calls consumePasswordReset({ token, newPassword }).
 *   4) Server hashes the token, finds the row, updates the password via admin API,
 *      marks the row used.
 */

const TOKEN_TTL_MINUTES = 30;

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function brandedResetEmail(link: string) {
  return `<!doctype html><html><body style="margin:0;background:#050B1F;font-family:Inter,Arial,sans-serif;color:#E6EEF8;">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px;">
    <div style="text-align:center;margin-bottom:24px;">
      <span style="font-family:'Space Grotesk',Arial,sans-serif;font-size:20px;font-weight:700;background:linear-gradient(135deg,#38BDF8,#34D399);-webkit-background-clip:text;color:transparent;">ISS VisionHub</span>
    </div>
    <div style="background:#0B1530;border:1px solid #1E293B;border-radius:16px;padding:32px;">
      <h1 style="font-family:'Space Grotesk',Arial,sans-serif;font-size:22px;margin:0 0 16px;color:#F8FAFC;">Reset your password</h1>
      <div style="font-size:15px;line-height:1.6;color:#CBD5E1;">
        <p>We received a request to reset the password for your ISS VisionHub Hosting Portal account.</p>
        <p>This link expires in ${TOKEN_TTL_MINUTES} minutes. If you didn't request this, you can safely ignore this email.</p>
      </div>
      <div style="margin-top:24px;">
        <a href="${link}" style="display:inline-block;background:linear-gradient(135deg,#38BDF8,#34D399);color:#050B1F;font-weight:600;padding:12px 20px;border-radius:10px;text-decoration:none;">Reset password</a>
      </div>
      <p style="margin-top:20px;font-size:12px;color:#64748B;word-break:break-all;">Or paste this URL into your browser:<br/>${link}</p>
    </div>
    <p style="text-align:center;margin-top:24px;font-size:12px;color:#64748B;">© ISS VisionHub — Turning Vision into Success</p>
  </div></body></html>`;
}

async function sendResend(to: string, subject: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY not configured");
  const from = process.env.RESEND_FROM_EMAIL || "ISS VisionHub Security <security@issvisionhub.online>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export const requestPasswordReset = createServerFn({ method: "POST" })
  .validator((d: { email: string; origin: string }) =>
    z.object({ email: z.string().email(), origin: z.string().url() }).parse(d),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // Look up user by email via admin API. We iterate the first page (portals are small).
    const { data: list, error } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
    if (error) throw new Error("Reset failed");
    const user = list.users.find((u) => u.email?.toLowerCase() === data.email.toLowerCase());
    // Always claim success (do not leak account existence)
    if (!user) return { ok: true };

    const token = randomBytes(32).toString("hex");
    const token_hash = hashToken(token);
    const expires_at = new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000).toISOString();

    const { error: insErr } = await supabaseAdmin
      .from("password_reset_tokens")
      .insert({ user_id: user.id, token_hash, expires_at });
    if (insErr) throw new Error("Reset failed");

    const link = `${data.origin.replace(/\/$/, "")}/reset-password?token=${token}`;
    await sendResend(user.email!, "Reset your ISS VisionHub password", brandedResetEmail(link));
    return { ok: true };
  });

export const consumePasswordReset = createServerFn({ method: "POST" })
  .validator((d: { token: string; newPassword: string }) =>
    z.object({ token: z.string().min(20), newPassword: z.string().min(8).max(200) }).parse(d),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const token_hash = hashToken(data.token);
    const { data: row, error } = await supabaseAdmin
      .from("password_reset_tokens")
      .select("id, user_id, expires_at, used_at")
      .eq("token_hash", token_hash)
      .maybeSingle();
    if (error || !row) throw new Error("Invalid or expired reset link");
    if (row.used_at) throw new Error("This reset link has already been used");
    if (new Date(row.expires_at).getTime() < Date.now()) throw new Error("This reset link has expired");

    const { error: updErr } = await supabaseAdmin.auth.admin.updateUserById(row.user_id, {
      password: data.newPassword,
    });
    if (updErr) throw new Error(updErr.message);

    await supabaseAdmin
      .from("password_reset_tokens")
      .update({ used_at: new Date().toISOString() })
      .eq("id", row.id);

    return { ok: true };
  });
