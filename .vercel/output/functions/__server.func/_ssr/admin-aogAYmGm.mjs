import { r as __toESM } from "../_runtime.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-tzXmnsAM.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { N as MailCheck, a as Users, dt as ArrowRight, g as ShieldCheck, nt as CircleDollarSign, pt as Activity, w as Receipt } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { r as createServerFn } from "./server-DbZ7BwFc.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Beewuob1.mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-aogAYmGm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	to: stringType().email(),
	subject: stringType().min(1).max(200),
	title: stringType().min(1).max(200),
	body: stringType().min(1),
	ctaLabel: stringType().optional(),
	ctaUrl: stringType().url().optional()
}).parse(d)).handler(createSsrRpc("d77815aa3220a89e875a31bfd2347c86c5e8638263cd4558d14af53bdb782719"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	to: stringType().email(),
	portalEmail: stringType(),
	password: stringType(),
	domain: stringType(),
	loginUrl: stringType().url()
}).parse(d)).handler(createSsrRpc("ae0731183a4dabb3d96a67434d7c93d66013489180fa053bb81a5e6d0f16837c"));
/** Admin-only: send a real test email to the signed-in admin. */
var sendResendTestEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("b186f4b1adda393716e22a47d4bc610bb94b0e7ea18fac3862482ee4fe278aa3"));
function AdminHome() {
	const [stats, setStats] = (0, import_react.useState)({});
	const [testingEmail, setTestingEmail] = (0, import_react.useState)(false);
	const testEmail = useServerFn(sendResendTestEmail);
	(0, import_react.useEffect)(() => {
		(async () => {
			const [u, i, activeMonthly] = await Promise.all([
				supabase.from("profiles").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("invoices").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("profiles").select("monthly_amount_cents").eq("billing_status", "active")
			]);
			const mrrCents = (activeMonthly.data ?? []).reduce((s, r) => s + (r.monthly_amount_cents ?? 0), 0);
			setStats({
				clients: u.count ?? 0,
				invoices: i.count ?? 0,
				mrrCents
			});
		})();
	}, []);
	const tiles = [{
		to: "/admin/users",
		icon: Users,
		label: "Clients",
		desc: "Create client accounts, set website domains, and manage monthly billing"
	}, {
		to: "/admin/invoices",
		icon: Receipt,
		label: "Invoices",
		desc: "Issue and track monthly invoices"
	}];
	async function sendTest() {
		setTestingEmail(true);
		try {
			const res = await testEmail();
			toast.success(res.id ? `Test email sent (${res.id})` : "Test email sent");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Email test failed");
		} finally {
			setTestingEmail(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3 text-primary" }), " Administrator"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
							children: ["Admin ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "console"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground",
							children: "Manage clients, hosting links, and monthly invoices."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						icon: Users,
						label: "Clients",
						value: stats.clients ?? "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						icon: CircleDollarSign,
						label: "Active MRR",
						value: stats.mrrCents !== void 0 ? `PKR ${(stats.mrrCents / 100).toLocaleString()}` : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						icon: Activity,
						label: "Invoices",
						value: stats.invoices ?? "—"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: tiles.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: t.to,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "group h-full border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, { className: "h-5 w-5 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-display text-lg font-semibold",
								children: t.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: t.desc
							})
						]
					})
				}, t.to))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border bg-card p-5 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, { className: "h-5 w-5 text-primary" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-semibold",
							children: "Email delivery check"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Send a real branded test email to your admin inbox."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: sendTest,
						disabled: testingEmail,
						variant: "outline",
						children: testingEmail ? "Sending…" : "Send test email"
					})]
				})
			})
		]
	});
}
function StatTile({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "border-border bg-card p-5 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 font-display text-2xl font-semibold",
			children: value
		})]
	});
}
export { AdminHome as component };
