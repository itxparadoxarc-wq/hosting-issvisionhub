import { t as createServerRpc } from "./createServerRpc-2uWX3aop.mjs";
import { a as stringType, i as objectType, n as enumType, r as numberType } from "../_libs/zod.mjs";
import { r as createServerFn } from "./server-jAYv-3ma.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CYaG_ppB.mjs";
import { r as requireAdmin } from "./admin.server-CaeUTN23.mjs";
// node_modules/.nitro/vite/services/ssr/assets/access-codes.functions-CCKYgb1d.js
var listAccessCodes_createServerFn_handler = createServerRpc({
	id: "5e101b231c2f2e409a730946f40b97458a56762878a63378553a7aed228cfe4a",
	name: "listAccessCodes",
	filename: "src/lib/access-codes.functions.ts"
}, (opts) => listAccessCodes.__executeServer(opts));
var listAccessCodes = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listAccessCodes_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context);
	const { data, error } = await context.supabase.from("access_codes").select("*").order("created_at", { ascending: false });
	if (error) throw new Error(error.message);
	return { codes: data ?? [] };
});
var createAccessCode_createServerFn_handler = createServerRpc({
	id: "a3b63412f80419d5fddc5b56a5e3f423338f9b70145082107205b70b6b23c611",
	name: "createAccessCode",
	filename: "src/lib/access-codes.functions.ts"
}, (opts) => createAccessCode.__executeServer(opts));
var createAccessCode = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	role: enumType(["admin", "client"]),
	notes: stringType().max(200).optional(),
	expires_in_hours: numberType().int().positive().max(2160).optional()
}).parse(d)).handler(createAccessCode_createServerFn_handler, async ({ data, context }) => {
	await requireAdmin(context);
	const ctx = context;
	const expires = data.expires_in_hours ? new Date(Date.now() + data.expires_in_hours * 36e5).toISOString() : null;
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
		role: data.role,
		notes: data.notes ?? null,
		expires_at: expires,
		created_by: ctx.userId
	}).select().single();
	if (error) throw new Error(error.message);
	return {
		code: row.code,
		id: row.id,
		role: row.role,
		expires_at: row.expires_at
	};
});
var deleteAccessCode_createServerFn_handler = createServerRpc({
	id: "c43783140d595e294286b8fb8fbfb930460d7f5b3244d6e80d9bed85f9446766",
	name: "deleteAccessCode",
	filename: "src/lib/access-codes.functions.ts"
}, (opts) => deleteAccessCode.__executeServer(opts));
var deleteAccessCode = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ id: stringType().uuid() }).parse(d)).handler(deleteAccessCode_createServerFn_handler, async ({ data, context }) => {
	await requireAdmin(context);
	const { error } = await context.supabase.from("access_codes").delete().eq("id", data.id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
export { createAccessCode_createServerFn_handler, deleteAccessCode_createServerFn_handler, listAccessCodes_createServerFn_handler };
