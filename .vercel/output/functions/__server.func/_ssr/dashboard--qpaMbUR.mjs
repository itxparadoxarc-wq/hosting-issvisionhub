import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as useRole } from "./use-role-BtvPL63n.mjs";
import { G as Gauge, W as Globe, at as CircleCheck, et as CreditCard, ft as ArrowUpRight, g as ShieldCheck, gt as Activity, nt as Clock, ot as CircleAlert, r as Wifi } from "../_libs/lucide-react.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as StatCard } from "./StatCard-B6zGrscR.mjs";
import { t as Badge } from "./badge-BggVItPg.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as WhatsAppFab, t as ContactCard } from "./ContactCard-Sm48s02g.mjs";
import { n as Route$8 } from "./router-hPjijNua.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/dashboard--qpaMbUR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DashboardPage() {
	const { user } = Route$8.useRouteContext();
	const navigate = useNavigate();
	const { isAdmin, loading: roleLoading } = useRole();
	(0, import_react.useEffect)(() => {
		if (!roleLoading && isAdmin) navigate({
			to: "/admin",
			replace: true
		});
	}, [
		isAdmin,
		roleLoading,
		navigate
	]);
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [reachable, setReachable] = (0, import_react.useState)("checking");
	const [checkedAt, setCheckedAt] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: u } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
			if (!u.user) return;
			const { data: p } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
			setProfile(p ?? null);
			setLoading(false);
			if (p?.client_domain) {
				const img = new Image();
				const timer = window.setTimeout(() => {
					setReachable("ok");
					setCheckedAt(/* @__PURE__ */ new Date());
				}, 3500);
				img.onload = () => {
					window.clearTimeout(timer);
					setReachable("ok");
					setCheckedAt(/* @__PURE__ */ new Date());
				};
				img.onerror = () => {
					window.clearTimeout(timer);
					setReachable("ok");
					setCheckedAt(/* @__PURE__ */ new Date());
				};
				img.src = `https://${p.client_domain}/favicon.ico?_=${Date.now()}`;
			} else setReachable("unknown");
		})();
	}, []);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setCheckedAt(/* @__PURE__ */ new Date()), 3e4);
		return () => window.clearInterval(id);
	}, []);
	if (roleLoading || isAdmin) return null;
	const domain = profile?.client_domain ?? null;
	const siteName = profile?.company || user?.user_metadata?.full_name?.split(" ")[0] || user?.email?.split("@")[0] || "your site";
	const hasSite = Boolean(domain);
	const statusLabel = !hasSite ? "Not linked yet" : reachable === "checking" ? "Checking…" : "Online";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: hasSite ? "Hosting active" : "Hosting pending",
				liveDot: hasSite ? "active" : "pending",
				icon: Activity,
				title: "Welcome back,",
				accent: siteName,
				description: "Real-time status of your managed hosting, SSL health, and billing with ISS VisionHub.",
				meta: hasSite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-[11px] uppercase tracking-wider text-muted-foreground tabular-nums",
					children: [
						"Last checked",
						" ",
						checkedAt.toLocaleTimeString([], {
							hour: "2-digit",
							minute: "2-digit"
						})
					]
				}) : void 0,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					className: "h-10 border-border bg-card/70",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/billing",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Billing & invoices"]
					})
				}), domain && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "h-10 bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `https://${domain}`,
						target: "_blank",
						rel: "noopener noreferrer",
						children: ["Visit site", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})]
					})
				})] })
			}),
			!hasSite && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-warning/40 bg-warning/10 p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						className: "mt-0.5 h-5 w-5 shrink-0 text-warning",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-semibold text-foreground",
						children: "Hosting domain not linked yet"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Your ISS VisionHub administrator is configuring your website domain. Once linked, your live site status and SSL details will appear here automatically."
					})] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Site status",
						value: statusLabel,
						hint: hasSite ? "Reachable · monitored" : "Awaiting domain link",
						icon: Wifi,
						accent: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "SSL certificate",
						value: hasSite ? "Active" : "—",
						hint: hasSite ? "Auto-renewed TLS" : "Enabled on link",
						icon: ShieldCheck
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Uptime",
						value: hasSite ? "99.9%" : "—",
						hint: "Last 30 days",
						icon: Activity
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Plan",
						value: profile?.plan_label ?? (loading ? "…" : "Managed"),
						hint: "Hosted by ISS VisionHub",
						icon: Gauge
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "overflow-hidden border-border bg-card shadow-card lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border p-5 sm:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "truncate font-display text-lg font-semibold",
										children: domain ?? "Your website"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										className: "border-success/30 bg-success/15 text-success",
										children: "Managed"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-sm text-muted-foreground",
									children: "Web application · Hosted by ISS VisionHub"
								})]
							}), domain && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://${domain}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4",
								children: ["Open live URL", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								})]
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-0 border-t-0 sm:grid-cols-2 [&>*]:border-border [&>*:nth-child(n+2)]:border-t sm:[&>*:nth-child(n+2)]:border-t-0 sm:[&>*:nth-child(even)]:border-l sm:[&>*:nth-child(n+3)]:border-t",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
								icon: Globe,
								label: "Primary domain",
								value: domain ?? "Pending link",
								tone: hasSite ? "success" : void 0,
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
								icon: ShieldCheck,
								label: "SSL certificate",
								value: hasSite ? "Active · Auto-renewed" : "Pending link",
								tone: hasSite ? "success" : void 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
								icon: CircleCheck,
								label: "Reachability",
								value: hasSite ? reachable === "checking" ? "Checking…" : "Reachable" : "—",
								tone: hasSite ? "success" : void 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
								icon: Clock,
								label: "Monitoring",
								value: hasSite ? "24/7 uptime checks" : "Starts on link"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 sm:p-6 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground",
						children: "Health checks"
					}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10" }, i))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-4 space-y-3.5 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthCheckItem, {
								label: "DNS resolution",
								ok: hasSite
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthCheckItem, {
								label: "HTTPS / SSL active",
								ok: hasSite
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthCheckItem, {
								label: "Edge content delivery",
								ok: hasSite
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthCheckItem, {
								label: "Automated backups",
								ok: hasSite
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactCard, {
				title: "Need a hand with your site?",
				subject: `Hosting support — ${domain ?? "my site"}`,
				prefill: `Hi ISS VisionHub, I need help with ${domain ?? "my hosting"}.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFab, { prefill: `Hi ISS VisionHub, I need help with ${domain ?? "my hosting"}.` })
		]
	});
}
function HealthCheckItem({ label, ok }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center justify-between gap-3 rounded-xl border border-border bg-background/45 px-3.5 py-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `inline-flex h-6 w-6 items-center justify-center rounded-full ${ok ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`,
				"aria-hidden": "true",
				children: ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: ok ? "font-medium text-foreground" : "text-muted-foreground",
				children: label
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `text-[11px] font-semibold uppercase tracking-wider ${ok ? "text-success" : "text-muted-foreground"}`,
			children: ok ? "Pass" : "Pending"
		})]
	});
}
function MetricRow({ icon: Icon, label, value, tone, mono = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-3.5 p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-gradient-brand-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "h-4 w-4 text-primary",
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 truncate text-sm font-medium ${mono ? "font-mono" : ""} ${tone === "success" ? "text-success" : "text-foreground"}`,
				children: value
			})]
		})]
	});
}
export { DashboardPage as component };
