import { t as createServerRpc } from "./createServerRpc-2uWX3aop.mjs";
import { a as stringType, i as objectType, n as enumType, r as numberType, t as booleanType } from "../_libs/zod.mjs";
import { r as createServerFn } from "./server-jAYv-3ma.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CYaG_ppB.mjs";
import { i as sanitizeDomain, n as invoiceNumber, r as requireAdmin, t as emailFromDomain } from "./admin.server-CaeUTN23.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin.functions-B6lBPQJP.js
var listAllUsers_createServerFn_handler = createServerRpc({
	id: "b3ef54427b9b6abe19b4e7fee6274e09e2e5a3e2f0432f352a6e602ed202cfc3",
	name: "listAllUsers",
	filename: "src/lib/admin.functions.ts"
}, (opts) => listAllUsers.__executeServer(opts));
var listAllUsers = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listAllUsers_createServerFn_handler, async ({ context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const [profilesRes, rolesRes] = await Promise.all([ctx.supabase.from("profiles").select("*").order("created_at", { ascending: false }), ctx.supabase.from("user_roles").select("*")]);
	if (profilesRes.error) throw new Error(profilesRes.error.message);
	if (rolesRes.error) throw new Error(rolesRes.error.message);
	const profiles = profilesRes.data ?? [];
	const roles = rolesRes.data ?? [];
	return { users: profiles.map((p) => {
		const role = roles.find((r) => r.user_id === p.id)?.role ?? "client";
		return {
			id: p.id,
			email: p.email ?? null,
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
			whatsapp: p.whatsapp ?? null,
			role,
			created_at: p.created_at,
			last_sign_in_at: null
		};
	}) };
});
var createClientAccount_createServerFn_handler = createServerRpc({
	id: "9c0a67a42dfb868c9c5d737faad4527a423d894a94ea5e4b2d90a40a003013d4",
	name: "createClientAccount",
	filename: "src/lib/admin.functions.ts"
}, (opts) => createClientAccount.__executeServer(opts));
var createClientAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	domain: stringType().min(3),
	email: stringType().email().optional(),
	password: stringType().min(8).optional(),
	full_name: stringType().min(1),
	company: stringType().optional(),
	phone: stringType().optional(),
	whatsapp: stringType().optional(),
	vercel_project_name: stringType().optional(),
	plan_label: stringType().optional(),
	monthly_amount_cents: numberType().int().nonnegative().optional(),
	currency: stringType().length(3).optional(),
	billing_start_date: stringType().nullable().optional()
}).parse(d)).handler(createClientAccount_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const domain = sanitizeDomain(data.domain);
	const suffix = process.env.CLIENT_EMAIL_DOMAIN || "clients.issvisionhub.online";
	const email = data.email?.trim().toLowerCase() || emailFromDomain(domain, suffix);
	const alpha = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
	const bytes = /* @__PURE__ */ new Uint32Array(12);
	crypto.getRandomValues(bytes);
	let code = "";
	for (let i = 0; i < 12; i++) {
		code += alpha[bytes[i] % 31];
		if (i === 3 || i === 7) code += "-";
	}
	const { data: row, error } = await ctx.supabase.from("access_codes").insert({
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
		billing_start_date: data.billing_start_date ?? null
	}).select("id, code, role, expires_at").single();
	if (error) throw new Error(error.message);
	try {
		const notify = await import("./notify.server-D_TzHpOI.mjs");
		const t = notify.emailActivationCode({
			role: "client",
			email,
			code: row.code,
			full_name: data.full_name,
			domain
		});
		await notify.sendEmail(email, t.subject, t.html);
		const admins = await notify.adminEmails(ctx.supabase);
		if (admins.length) await notify.sendEmail(admins, `Client access prepared — ${domain}`, t.html);
	} catch (e) {
		console.error("[createClientAccount] email error", e.message);
		throw new Error(`Activation code created, but email delivery failed: ${e.message}`);
	}
	return {
		id: row.id,
		email,
		domain,
		code: row.code,
		role: row.role,
		expires_at: row.expires_at
	};
});
var createAdminAccount_createServerFn_handler = createServerRpc({
	id: "6b890032044410e8d6de36e81b891596945e14177bb77c54e834a0285794a171",
	name: "createAdminAccount",
	filename: "src/lib/admin.functions.ts"
}, (opts) => createAdminAccount.__executeServer(opts));
var createAdminAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	email: stringType().email(),
	password: stringType().min(8).optional(),
	full_name: stringType().min(1)
}).parse(d)).handler(createAdminAccount_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const alpha = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
	const bytes = /* @__PURE__ */ new Uint32Array(12);
	let code = "";
	for (let i = 0; i < 12; i++) {
		code += alpha[bytes[i] % 31];
		if (i === 3 || i === 7) code += "-";
	}
	const { data: row, error } = await ctx.supabase.from("access_codes").insert({
		code,
		role: "admin",
		notes: `Prepared admin activation for ${data.email}`,
		created_by: ctx.userId,
		email: data.email,
		full_name: data.full_name
	}).select("id, code, role, expires_at").single();
	if (error) throw new Error(error.message);
	try {
		const notify = await import("./notify.server-D_TzHpOI.mjs");
		const t = notify.emailActivationCode({
			role: "admin",
			email: data.email,
			code: row.code,
			full_name: data.full_name
		});
		await notify.sendEmail(data.email, t.subject, t.html);
		const admins = await notify.adminEmails(ctx.supabase);
		if (admins.length) await notify.sendEmail(admins, `Admin access prepared — ${data.email}`, t.html);
	} catch (e) {
		console.error("[createAdminAccount] email error", e.message);
		throw new Error(`Activation code created, but email delivery failed: ${e.message}`);
	}
	return {
		id: row.id,
		email: data.email,
		code: row.code,
		role: row.role,
		expires_at: row.expires_at
	};
});
var updateClientBilling_createServerFn_handler = createServerRpc({
	id: "1b9c3a1c93eaa9dbd658b40a28b9339ac816b0b89965fb5227d079f1da381181",
	name: "updateClientBilling",
	filename: "src/lib/admin.functions.ts"
}, (opts) => updateClientBilling.__executeServer(opts));
var updateClientBilling = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	full_name: stringType().optional(),
	company: stringType().nullable().optional(),
	phone: stringType().nullable().optional(),
	whatsapp: stringType().nullable().optional(),
	client_domain: stringType().nullable().optional(),
	vercel_project_name: stringType().nullable().optional(),
	plan_label: stringType().nullable().optional(),
	monthly_amount_cents: numberType().int().nonnegative().nullable().optional(),
	currency: stringType().length(3).nullable().optional(),
	billing_start_date: stringType().nullable().optional(),
	next_billing_date: stringType().nullable().optional(),
	billing_status: enumType([
		"active",
		"past_due",
		"canceled"
	]).optional()
}).parse(d)).handler(updateClientBilling_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const patch = {};
	for (const k of [
		"full_name",
		"company",
		"phone",
		"whatsapp",
		"client_domain",
		"vercel_project_name",
		"plan_label",
		"monthly_amount_cents",
		"currency",
		"billing_start_date",
		"next_billing_date",
		"billing_status"
	]) if (k in data && data[k] !== void 0) patch[k] = data[k];
	if (typeof patch.client_domain === "string") {
		patch.client_domain = sanitizeDomain(patch.client_domain);
		if (!patch.client_domain) patch.client_domain = null;
	}
	if (typeof patch.vercel_project_name === "string") patch.vercel_project_name = null;
	const { error } = await ctx.supabase.from("profiles").update(patch).eq("id", data.user_id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var verifyVercelProject_createServerFn_handler = createServerRpc({
	id: "da382622f082be684cf1ebd5b5108f984c9ab2be18d7e36e48f4a5e3be6c1880",
	name: "verifyVercelProject",
	filename: "src/lib/admin.functions.ts"
}, (opts) => verifyVercelProject.__executeServer(opts));
var verifyVercelProject = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ project_name: stringType().min(1).max(100) }).parse(d)).handler(verifyVercelProject_createServerFn_handler, async ({ data, context }) => {
	await requireAdmin(context);
	return {
		ok: true,
		id: "manual",
		name: sanitizeDomain(data.project_name.trim())
	};
});
var setUserActive_createServerFn_handler = createServerRpc({
	id: "afdf58b4fc4bd96b522199d2b02179c757e9183b055e255f88309c12982250af",
	name: "setUserActive",
	filename: "src/lib/admin.functions.ts"
}, (opts) => setUserActive.__executeServer(opts));
var setUserActive = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	is_active: booleanType()
}).parse(d)).handler(setUserActive_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	if (data.user_id === ctx.userId && !data.is_active) throw new Error("You cannot disable your own admin account.");
	const { error } = await ctx.supabase.from("profiles").update({ is_active: data.is_active }).eq("id", data.user_id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var setUserRole_createServerFn_handler = createServerRpc({
	id: "db980dd7fbef43d3fc13d10ddc5f8ed5aae0f52362aa36d741670b7c62aab77f",
	name: "setUserRole",
	filename: "src/lib/admin.functions.ts"
}, (opts) => setUserRole.__executeServer(opts));
var setUserRole = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	role: enumType(["admin", "client"])
}).parse(d)).handler(setUserRole_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	if (data.user_id === ctx.userId && data.role !== "admin") throw new Error("You cannot remove your own admin role.");
	await ctx.supabase.from("user_roles").delete().eq("user_id", data.user_id);
	const { error } = await ctx.supabase.from("user_roles").insert({
		user_id: data.user_id,
		role: data.role
	});
	if (error) throw new Error(error.message);
	return { ok: true };
});
var resetUserPassword_createServerFn_handler = createServerRpc({
	id: "ad94b442b4b58a20ca59ea52c0cf0af5c7ea7f1cb1b349c7ee7cba93b5934138",
	name: "resetUserPassword",
	filename: "src/lib/admin.functions.ts"
}, (opts) => resetUserPassword.__executeServer(opts));
var resetUserPassword = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	password: stringType().min(8)
}).parse(d)).handler(resetUserPassword_createServerFn_handler, async ({ data, context }) => {
	await requireAdmin(context);
	throw new Error("Direct password resets are disabled in Vercel-safe mode. Ask the user to use the password reset link on the sign-in page.");
});
var deleteUserAccount_createServerFn_handler = createServerRpc({
	id: "11b8f7e30db9be9bcaabba5794d8d62f3956f1e9408af54c072dc998a1895b17",
	name: "deleteUserAccount",
	filename: "src/lib/admin.functions.ts"
}, (opts) => deleteUserAccount.__executeServer(opts));
var deleteUserAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ user_id: stringType().uuid() }).parse(d)).handler(deleteUserAccount_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	if (data.user_id === ctx.userId) throw new Error("You cannot delete your own admin account here.");
	await ctx.supabase.from("user_roles").delete().eq("user_id", data.user_id);
	const { error } = await ctx.supabase.from("profiles").delete().eq("id", data.user_id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var deleteMyAccount_createServerFn_handler = createServerRpc({
	id: "5874d6570c8903e5c2083930429afc49d78e317a631db9c0e9f70c039483bbdc",
	name: "deleteMyAccount",
	filename: "src/lib/admin.functions.ts"
}, (opts) => deleteMyAccount.__executeServer(opts));
var deleteMyAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(deleteMyAccount_createServerFn_handler, async ({ context }) => {
	const ctx = context;
	const { error } = await ctx.supabase.from("profiles").update({ is_active: false }).eq("id", ctx.userId);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var createInvoice_createServerFn_handler = createServerRpc({
	id: "478a604ce1ee854f4c8c4965259272094476818e25ed336a47d70c52487817ae",
	name: "createInvoice",
	filename: "src/lib/admin.functions.ts"
}, (opts) => createInvoice.__executeServer(opts));
var createInvoice = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	amount: numberType().positive(),
	currency: stringType().length(3).default("PKR"),
	description: stringType().max(500).optional(),
	due_date: stringType().nullable().optional()
}).parse(d)).handler(createInvoice_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const currency = data.currency ?? "PKR";
	const { data: row, error } = await ctx.supabase.from("invoices").insert({
		user_id: data.user_id,
		invoice_number: invoiceNumber(),
		amount: data.amount,
		currency,
		description: data.description ?? null,
		due_date: data.due_date ?? null,
		status: "pending"
	}).select().single();
	if (error) throw new Error(error.message);
	const amountLabel = `${currency} ${Number(data.amount).toLocaleString()}`;
	const dueLabel = data.due_date ? new Date(data.due_date).toLocaleDateString() : null;
	await ctx.supabase.from("notifications").insert({
		user_id: data.user_id,
		type: "invoice",
		title: `New invoice — ${amountLabel}`,
		body: `${data.description ?? "Monthly hosting"}${dueLabel ? ` · Due ${dueLabel}` : ""}. Invoice ${row.invoice_number}.`,
		link: "/billing"
	});
	try {
		const { sendInvoiceCreatedEmails } = await import("./billing-email.server-Y6JlBrkx.mjs");
		const emailReceipts = await sendInvoiceCreatedEmails(ctx, row);
		return {
			id: row.id,
			invoice_number: row.invoice_number,
			emailReceipts
		};
	} catch (e) {
		console.error("[createInvoice] email error", e.message);
		throw new Error(`Invoice created, but email delivery failed: ${e.message}`);
	}
});
var setInvoiceStatus_createServerFn_handler = createServerRpc({
	id: "0f9bfab5d6971794064568761d96a8cfd45fe7f09fb269fd3d4fd680fe6dc46a",
	name: "setInvoiceStatus",
	filename: "src/lib/admin.functions.ts"
}, (opts) => setInvoiceStatus.__executeServer(opts));
var setInvoiceStatus = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	invoice_id: stringType().uuid(),
	status: enumType([
		"pending",
		"paid",
		"failed",
		"cancelled"
	])
}).parse(d)).handler(setInvoiceStatus_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const { data: updated, error } = await ctx.supabase.from("invoices").update({ status: data.status }).eq("id", data.invoice_id).select("*").maybeSingle();
	if (error) throw new Error(error.message);
	const emailReceipts = [];
	if (updated) {
		const label = data.status === "paid" ? "Payment confirmed" : data.status === "failed" ? "Payment failed" : data.status === "cancelled" ? "Invoice cancelled" : "Invoice updated";
		await ctx.supabase.from("notifications").insert({
			user_id: updated.user_id,
			type: "invoice",
			title: `${label} — ${updated.invoice_number}`,
			body: `${updated.currency} ${Number(updated.amount).toLocaleString()}`,
			link: "/billing"
		});
		if (data.status === "paid" || data.status === "failed" || data.status === "cancelled") try {
			const { sendInvoiceStatusEmails } = await import("./billing-email.server-Y6JlBrkx.mjs");
			emailReceipts.push(...await sendInvoiceStatusEmails(ctx, updated, data.status));
		} catch (e) {
			console.error("[setInvoiceStatus] email error", e.message);
			throw new Error(`Status updated, but email delivery failed: ${e.message}`);
		}
	}
	return {
		ok: true,
		emailReceipts
	};
});
var reissueInvoiceEmail_createServerFn_handler = createServerRpc({
	id: "e27a2e7b07a8cb226467387f2a7c8f12580a119d9a5154bdc83226af5d5c45e7",
	name: "reissueInvoiceEmail",
	filename: "src/lib/admin.functions.ts"
}, (opts) => reissueInvoiceEmail.__executeServer(opts));
var reissueInvoiceEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ invoice_id: stringType().uuid() }).parse(d)).handler(reissueInvoiceEmail_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const { data: invoice, error } = await ctx.supabase.from("invoices").select("id,user_id,invoice_number,amount,currency,description,due_date,payment_method,payment_reference,status").eq("id", data.invoice_id).maybeSingle();
	if (error) throw new Error(error.message);
	if (!invoice) throw new Error("Invoice not found");
	try {
		const { sendInvoiceCreatedEmails, sendInvoiceStatusEmails, sendPaymentSubmittedEmails } = await import("./billing-email.server-Y6JlBrkx.mjs");
		const status = invoice.status;
		return {
			ok: true,
			emailReceipts: status === "paid" || status === "failed" || status === "cancelled" ? await sendInvoiceStatusEmails(ctx, invoice, status) : status === "submitted" ? await sendPaymentSubmittedEmails(ctx, invoice) : await sendInvoiceCreatedEmails(ctx, invoice)
		};
	} catch (e) {
		console.error("[reissueInvoiceEmail] email error", e.message);
		throw new Error(`Email delivery failed: ${e.message}`);
	}
});
var deleteInvoice_createServerFn_handler = createServerRpc({
	id: "6a472b29ddb2bd7f6557bb2fbbf182c7e087d4335474818a91e6187b5374422b",
	name: "deleteInvoice",
	filename: "src/lib/admin.functions.ts"
}, (opts) => deleteInvoice.__executeServer(opts));
var deleteInvoice = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ invoice_id: stringType().uuid() }).parse(d)).handler(deleteInvoice_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	await requireAdmin(ctx);
	const { error } = await ctx.supabase.from("invoices").delete().eq("id", data.invoice_id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var submitPaymentProof_createServerFn_handler = createServerRpc({
	id: "7c4db30f8a2c6800c0a2695b433bcbef24d98a5ab15226f1c94393925e4229f7",
	name: "submitPaymentProof",
	filename: "src/lib/admin.functions.ts"
}, (opts) => submitPaymentProof.__executeServer(opts));
var submitPaymentProof = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	invoice_id: stringType().uuid(),
	payment_method: stringType().min(2).max(60),
	payment_reference: stringType().min(2).max(120),
	note: stringType().max(500).optional()
}).parse(d)).handler(submitPaymentProof_createServerFn_handler, async ({ data, context }) => {
	const ctx = context;
	const { data: inv, error: fErr } = await ctx.supabase.from("invoices").select("id,user_id,invoice_number,amount,currency,description").eq("id", data.invoice_id).maybeSingle();
	if (fErr || !inv) throw new Error("Invoice not found");
	if (inv.user_id !== ctx.userId) throw new Error("Forbidden");
	const { error } = await ctx.supabase.from("invoices").update({
		status: "submitted",
		payment_method: data.payment_method,
		payment_reference: data.payment_reference
	}).eq("id", data.invoice_id);
	if (error) throw new Error(error.message);
	const { data: admins } = await ctx.supabase.from("user_roles").select("user_id").eq("role", "admin");
	if (admins?.length) await ctx.supabase.from("notifications").insert(admins.map((a) => ({
		user_id: a.user_id,
		type: "payment_submitted",
		title: `Payment submitted — ${inv.invoice_number}`,
		body: `${data.payment_method} · Ref ${data.payment_reference}${data.note ? ` — ${data.note}` : ""}`,
		link: "/admin/invoices"
	})));
	try {
		const invLike = {
			...inv,
			payment_method: data.payment_method,
			payment_reference: data.payment_reference
		};
		const { sendPaymentSubmittedEmails } = await import("./billing-email.server-Y6JlBrkx.mjs");
		return {
			ok: true,
			emailReceipts: await sendPaymentSubmittedEmails(ctx, invLike)
		};
	} catch (e) {
		console.error("[submitPaymentProof] email error", e.message);
		throw new Error(`Payment proof saved, but email delivery failed: ${e.message}`);
	}
});
export { createAdminAccount_createServerFn_handler, createClientAccount_createServerFn_handler, createInvoice_createServerFn_handler, deleteInvoice_createServerFn_handler, deleteMyAccount_createServerFn_handler, deleteUserAccount_createServerFn_handler, listAllUsers_createServerFn_handler, reissueInvoiceEmail_createServerFn_handler, resetUserPassword_createServerFn_handler, setInvoiceStatus_createServerFn_handler, setUserActive_createServerFn_handler, setUserRole_createServerFn_handler, submitPaymentProof_createServerFn_handler, updateClientBilling_createServerFn_handler, verifyVercelProject_createServerFn_handler };
