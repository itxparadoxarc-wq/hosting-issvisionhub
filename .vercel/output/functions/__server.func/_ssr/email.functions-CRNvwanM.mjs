import { t as createServerRpc } from "./createServerRpc-BfQ7aLXc.mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { r as createServerFn } from "./server-BBnnlkxj.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CLbr0fXa.mjs";
// node_modules/.nitro/vite/services/ssr/assets/email.functions-CRNvwanM.js
/** Admin-only: send arbitrary branded email (welcome, credentials, etc.). */
var sendBrandedEmail_createServerFn_handler = createServerRpc({
	id: "d77815aa3220a89e875a31bfd2347c86c5e8638263cd4558d14af53bdb782719",
	name: "sendBrandedEmail",
	filename: "src/lib/email.functions.ts"
}, (opts) => sendBrandedEmail.__executeServer(opts));
var sendBrandedEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	to: stringType().email(),
	subject: stringType().min(1).max(200),
	title: stringType().min(1).max(200),
	body: stringType().min(1),
	ctaLabel: stringType().optional(),
	ctaUrl: stringType().url().optional()
}).parse(d)).handler(sendBrandedEmail_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	const { data: isAdmin } = await ctx.supabase.rpc("has_role", {
		_user_id: ctx.userId,
		_role: "admin"
	});
	if (!isAdmin) throw new Error("Forbidden");
	const notify = await import("./notify.server-D_TzHpOI.mjs");
	const bodyHtml = `<div>${data.body}</div>`;
	const html = notify.brandedShell(data.title, bodyHtml, data.ctaLabel, data.ctaUrl);
	return { id: (await notify.sendEmail(data.to, data.subject, html)).id };
});
var sendClientWelcome_createServerFn_handler = createServerRpc({
	id: "ae0731183a4dabb3d96a67434d7c93d66013489180fa053bb81a5e6d0f16837c",
	name: "sendClientWelcome",
	filename: "src/lib/email.functions.ts"
}, (opts) => sendClientWelcome.__executeServer(opts));
var sendClientWelcome = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	to: stringType().email(),
	portalEmail: stringType(),
	password: stringType(),
	domain: stringType(),
	loginUrl: stringType().url()
}).parse(d)).handler(sendClientWelcome_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	const { data: isAdmin } = await ctx.supabase.rpc("has_role", {
		_user_id: ctx.userId,
		_role: "admin"
	});
	if (!isAdmin) throw new Error("Forbidden");
	const notify = await import("./notify.server-D_TzHpOI.mjs");
	const inner = `
      <p style="margin:0 0 12px;">Welcome to your ISS VisionHub Hosting Portal for <strong style="color:#F8FAFC;">${data.domain}</strong>.</p>
      <p style="margin:0 0 8px;">Your login credentials:</p>
      <div style="background:#050B1F;border:1px solid #1E293B;border-radius:10px;padding:16px;font-family:'JetBrains Mono',monospace;font-size:13px;">
        <div><span style="color:#64748B;">Email:</span> ${data.portalEmail}</div>
        <div style="margin-top:6px;"><span style="color:#64748B;">Password:</span> ${data.password}</div>
      </div>
      <p style="margin-top:16px;font-size:13px;color:#94A3B8;">Please change your password after signing in.</p>`;
	const html = notify.brandedShell("Your portal is ready", inner, "Sign in", data.loginUrl);
	return { id: (await notify.sendEmail(data.to, "Your ISS VisionHub Portal is ready", html)).id };
});
var sendTestEmail_createServerFn_handler = createServerRpc({
	id: "d732dbd0324b5de3cd27374b91a2d4196cd6a42ec4166af82f02cfbf6319a58a",
	name: "sendTestEmail",
	filename: "src/lib/email.functions.ts"
}, (opts) => sendTestEmail.__executeServer(opts));
var sendTestEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(sendTestEmail_createServerFn_handler, async ({ context }) => {
	const ctx = context;
	const { data: isAdmin } = await ctx.supabase.rpc("has_role", {
		_user_id: ctx.userId,
		_role: "admin"
	});
	if (!isAdmin) throw new Error("Forbidden");
	const { data: profile, error: profileError } = await ctx.supabase.from("profiles").select("email,full_name").eq("id", ctx.userId).maybeSingle();
	if (profileError) throw new Error(profileError.message);
	const to = profile?.email || process.env.DEFAULT_ADMIN_EMAIL;
	if (!to) throw new Error("No admin email is available for the test.");
	const name = profile?.full_name || "Admin";
	const notify = await import("./notify.server-D_TzHpOI.mjs");
	const inner = `<p style="margin:0 0 10px;">Hi ${name}, ISS VisionHub Email Service can now send branded transactional emails.</p><p style="margin:0;">Invoice, payment-submitted, and payment-status emails will use this same sender and styling.</p>`;
	const html = notify.brandedShell("ISS VisionHub email test successful", inner, "Open portal", "https://hosting.issvisionhub.online/admin");
	return { id: (await notify.sendEmail(to, "ISS VisionHub email test", html)).id };
});
export { sendBrandedEmail_createServerFn_handler, sendClientWelcome_createServerFn_handler, sendTestEmail_createServerFn_handler };
