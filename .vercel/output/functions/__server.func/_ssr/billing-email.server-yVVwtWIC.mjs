// node_modules/.nitro/vite/services/ssr/assets/billing-email.server-yVVwtWIC.js
function cleanEmail(email) {
	const value = email?.trim().toLowerCase();
	return value && value.includes("@") ? value : null;
}
async function getClient(ctx, userId) {
	const { data, error } = await ctx.supabase.from("profiles").select("email,full_name,client_domain").eq("id", userId).maybeSingle();
	if (error) throw new Error(error.message);
	return data ?? {};
}
async function logEmailActivity(ctx, action, invoiceId, receipts) {
	const { error } = await ctx.supabase.from("activity_logs").insert({
		user_id: ctx.userId,
		action,
		entity: "invoice_email",
		entity_id: invoiceId ?? null,
		metadata: { receipts }
	});
	if (error) console.error("[billing-email] activity log failed", error.message);
}
async function sendInvoiceCreatedEmails(ctx, invoice) {
	const notify = await import("./notify.server-xGrk45IA.mjs");
	const client = await getClient(ctx, invoice.user_id);
	const receipts = [];
	const clientEmail = cleanEmail(client.email);
	if (!clientEmail) throw new Error("Client profile has no valid email address, so the invoice email cannot be delivered.");
	const clientTemplate = notify.emailInvoiceCreated(invoice, client);
	const clientSent = await notify.sendResend(clientEmail, clientTemplate.subject, clientTemplate.html);
	receipts.push({
		kind: "client",
		id: clientSent.id,
		recipients: clientSent.recipients
	});
	const admins = await notify.adminEmails(ctx.supabase);
	if (!admins.length) throw new Error("No administrator email address is available for invoice notifications.");
	const adminTemplate = notify.emailNewInvoiceToAdmin(invoice, client);
	const adminSent = await notify.sendResend(admins, adminTemplate.subject, adminTemplate.html);
	receipts.push({
		kind: "admin",
		id: adminSent.id,
		recipients: adminSent.recipients
	});
	await logEmailActivity(ctx, "invoice_email_sent", invoice.id, receipts);
	return receipts;
}
async function sendInvoiceStatusEmails(ctx, invoice, status) {
	const notify = await import("./notify.server-xGrk45IA.mjs");
	const client = await getClient(ctx, invoice.user_id);
	const receipts = [];
	const clientEmail = cleanEmail(client.email);
	if (!clientEmail) throw new Error("Client profile has no valid email address, so the invoice status email cannot be delivered.");
	const clientTemplate = status === "paid" ? notify.emailInvoicePaid(invoice, client) : status === "failed" ? notify.emailInvoiceFailed(invoice, client) : notify.emailInvoiceCancelled(invoice, client);
	const clientSent = await notify.sendResend(clientEmail, clientTemplate.subject, clientTemplate.html);
	receipts.push({
		kind: "client",
		id: clientSent.id,
		recipients: clientSent.recipients
	});
	const admins = await notify.adminEmails(ctx.supabase);
	if (!admins.length) throw new Error("No administrator email address is available for invoice notifications.");
	const adminTemplate = notify.emailInvoiceStatusToAdmin(invoice, client, status);
	const adminSent = await notify.sendResend(admins, adminTemplate.subject, adminTemplate.html);
	receipts.push({
		kind: "admin",
		id: adminSent.id,
		recipients: adminSent.recipients
	});
	await logEmailActivity(ctx, `invoice_${status}_email_sent`, invoice.id, receipts);
	return receipts;
}
async function sendPaymentSubmittedEmails(ctx, invoice) {
	const notify = await import("./notify.server-xGrk45IA.mjs");
	const client = await getClient(ctx, invoice.user_id);
	const receipts = [];
	const clientEmail = cleanEmail(client.email);
	if (!clientEmail) throw new Error("Client profile has no valid email address, so the payment confirmation email cannot be delivered.");
	const clientTemplate = notify.emailPaymentSubmittedToClient(invoice, client);
	const clientSent = await notify.sendResend(clientEmail, clientTemplate.subject, clientTemplate.html);
	receipts.push({
		kind: "client",
		id: clientSent.id,
		recipients: clientSent.recipients
	});
	const admins = await notify.adminEmails(ctx.supabase);
	if (!admins.length) throw new Error("No administrator email address is available for payment notifications.");
	const adminTemplate = notify.emailPaymentSubmittedToAdmin(invoice, client);
	const adminSent = await notify.sendResend(admins, adminTemplate.subject, adminTemplate.html);
	receipts.push({
		kind: "admin",
		id: adminSent.id,
		recipients: adminSent.recipients
	});
	await logEmailActivity(ctx, "payment_submission_email_sent", invoice.id, receipts);
	return receipts;
}
export { sendInvoiceCreatedEmails, sendInvoiceStatusEmails, sendPaymentSubmittedEmails };
