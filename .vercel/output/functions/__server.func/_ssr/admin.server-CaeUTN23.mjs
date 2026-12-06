// node_modules/.nitro/vite/services/ssr/assets/admin.server-CaeUTN23.js
async function requireAdmin(context) {
	const ctx = context;
	const { data, error } = await ctx.supabase.rpc("has_role", {
		_user_id: ctx.userId,
		_role: "admin"
	});
	if (error) throw new Error(error.message ?? "Role check failed");
	if (!data) throw new Error("Forbidden: admin role required");
}
function sanitizeDomain(input) {
	return input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "").replace(/\s+/g, "");
}
function emailFromDomain(domain, suffix) {
	return `${domain.replace(/[^a-z0-9.-]/g, "-")}@${suffix}`;
}
function invoiceNumber() {
	const d = /* @__PURE__ */ new Date();
	return `INV-${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
export { sanitizeDomain as i, invoiceNumber as n, requireAdmin as r, emailFromDomain as t };
