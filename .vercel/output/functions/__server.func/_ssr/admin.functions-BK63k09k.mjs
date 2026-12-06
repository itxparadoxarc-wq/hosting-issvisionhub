import { t as createSsrRpc } from "./createSsrRpc-CpdDZj6v.mjs";
import { r as createServerFn } from "./server-BBnnlkxj.mjs";
import { a as stringType, i as objectType, n as enumType, r as numberType, t as booleanType } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CLbr0fXa.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin.functions-BK63k09k.js
var listAllUsers = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("b3ef54427b9b6abe19b4e7fee6274e09e2e5a3e2f0432f352a6e602ed202cfc3"));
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
}).parse(d)).handler(createSsrRpc("9c0a67a42dfb868c9c5d737faad4527a423d894a94ea5e4b2d90a40a003013d4"));
var createAdminAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	email: stringType().email(),
	password: stringType().min(8).optional(),
	full_name: stringType().min(1)
}).parse(d)).handler(createSsrRpc("6b890032044410e8d6de36e81b891596945e14177bb77c54e834a0285794a171"));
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
}).parse(d)).handler(createSsrRpc("1b9c3a1c93eaa9dbd658b40a28b9339ac816b0b89965fb5227d079f1da381181"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ project_name: stringType().min(1).max(100) }).parse(d)).handler(createSsrRpc("da382622f082be684cf1ebd5b5108f984c9ab2be18d7e36e48f4a5e3be6c1880"));
var setUserActive = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	is_active: booleanType()
}).parse(d)).handler(createSsrRpc("afdf58b4fc4bd96b522199d2b02179c757e9183b055e255f88309c12982250af"));
var setUserRole = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	role: enumType(["admin", "client"])
}).parse(d)).handler(createSsrRpc("db980dd7fbef43d3fc13d10ddc5f8ed5aae0f52362aa36d741670b7c62aab77f"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	password: stringType().min(8)
}).parse(d)).handler(createSsrRpc("ad94b442b4b58a20ca59ea52c0cf0af5c7ea7f1cb1b349c7ee7cba93b5934138"));
var deleteUserAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ user_id: stringType().uuid() }).parse(d)).handler(createSsrRpc("11b8f7e30db9be9bcaabba5794d8d62f3956f1e9408af54c072dc998a1895b17"));
var deleteMyAccount = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("5874d6570c8903e5c2083930429afc49d78e317a631db9c0e9f70c039483bbdc"));
var createInvoice = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	user_id: stringType().uuid(),
	amount: numberType().positive(),
	currency: stringType().length(3).default("PKR"),
	description: stringType().max(500).optional(),
	due_date: stringType().nullable().optional()
}).parse(d)).handler(createSsrRpc("478a604ce1ee854f4c8c4965259272094476818e25ed336a47d70c52487817ae"));
var setInvoiceStatus = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	invoice_id: stringType().uuid(),
	status: enumType([
		"pending",
		"paid",
		"failed",
		"cancelled"
	])
}).parse(d)).handler(createSsrRpc("0f9bfab5d6971794064568761d96a8cfd45fe7f09fb269fd3d4fd680fe6dc46a"));
var reissueInvoiceEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ invoice_id: stringType().uuid() }).parse(d)).handler(createSsrRpc("e27a2e7b07a8cb226467387f2a7c8f12580a119d9a5154bdc83226af5d5c45e7"));
var deleteInvoice = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ invoice_id: stringType().uuid() }).parse(d)).handler(createSsrRpc("6a472b29ddb2bd7f6557bb2fbbf182c7e087d4335474818a91e6187b5374422b"));
var submitPaymentProof = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	invoice_id: stringType().uuid(),
	payment_method: stringType().min(2).max(60),
	payment_reference: stringType().min(2).max(120),
	note: stringType().max(500).optional()
}).parse(d)).handler(createSsrRpc("7c4db30f8a2c6800c0a2695b433bcbef24d98a5ab15226f1c94393925e4229f7"));
export { deleteMyAccount as a, reissueInvoiceEmail as c, setUserRole as d, submitPaymentProof as f, deleteInvoice as i, setInvoiceStatus as l, createClientAccount as n, deleteUserAccount as o, updateClientBilling as p, createInvoice as r, listAllUsers as s, createAdminAccount as t, setUserActive as u };
