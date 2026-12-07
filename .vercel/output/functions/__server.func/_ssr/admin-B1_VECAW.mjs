import { r as __toESM } from "../_runtime.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-D_1sPPSf.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as StatCard } from "./StatCard-B6zGrscR.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { A as Package, B as KeyRound, H as Inbox, N as MailCheck, a as Users, g as ShieldCheck, gt as Activity, i as Wallet, it as CircleDollarSign, pt as ArrowRight, w as Receipt } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { r as createServerFn } from "./server-jAYv-3ma.mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-CYaG_ppB.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-B1_VECAW.js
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
var sendTestEmail = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("d732dbd0324b5de3cd27374b91a2d4196cd6a42ec4166af82f02cfbf6319a58a"));
function AdminHome() {
	const [stats, setStats] = (0, import_react.useState)({});
	const [testingEmail, setTestingEmail] = (0, import_react.useState)(false);
	const testEmail = useServerFn(sendTestEmail);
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
	const tiles = [
		{
			to: "/admin/users",
			icon: Users,
			label: "Clients & users",
			desc: "Create activation codes, set live domains, and manage monthly billing."
		},
		{
			to: "/admin/invoices",
			icon: Receipt,
			label: "Invoices & revenue",
			desc: "Issue invoices, review payment proofs, and trigger receipt emails."
		},
		{
			to: "/admin/access-codes",
			icon: KeyRound,
			label: "Access codes",
			desc: "Generate single-use invite codes for new clients and administrators."
		},
		{
			to: "/admin/plan-requests",
			icon: Inbox,
			label: "Plan requests",
			desc: "Follow up on Enterprise and custom hosting quote inquiries."
		},
		{
			to: "/admin/plans",
			icon: Package,
			label: "Hosting plans",
			desc: "Configure plan tiers, pricing, and featured highlights shown on the homepage."
		},
		{
			to: "/admin/payment-methods",
			icon: Wallet,
			label: "Payment methods",
			desc: "Manage NayaPay, SadaPay, Standard Chartered, Bank, JazzCash, and Wise accounts shown on billing."
		}
	];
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
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Administrator",
				icon: ShieldCheck,
				title: "Admin",
				accent: "console",
				description: "Manage clients, hosting links, plans, access codes, and monthly invoices."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: Users,
						label: "Total accounts",
						value: stats.clients !== void 0 ? String(stats.clients) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: CircleDollarSign,
						label: "Active MRR",
						value: stats.mrrCents !== void 0 ? `PKR ${(stats.mrrCents / 100).toLocaleString()}` : "—",
						accent: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: Activity,
						label: "Invoices",
						value: stats.invoices !== void 0 ? String(stats.invoices) : "—"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: tiles.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: t.to,
					className: "rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "group h-full border-border bg-card p-5 shadow-card transition-colors hover:border-primary/45",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, {
										className: "h-5 w-5 text-primary",
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary",
									"aria-hidden": "true"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-lg font-semibold",
								children: t.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed text-muted-foreground",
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
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, {
								className: "h-5 w-5 text-primary",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-semibold",
							children: "Email delivery check"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Send a live branded test email to your administrator inbox via ISS VisionHub Email."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: sendTest,
						disabled: testingEmail,
						variant: "outline",
						className: "h-10 shrink-0",
						children: testingEmail ? "Sending…" : "Send test email"
					})]
				})
			})
		]
	});
}
export { AdminHome as component };
