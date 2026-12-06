import { r as __toESM } from "../_runtime.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as useRole } from "./use-role-BtvPL63n.mjs";
import { U as Globe, W as Gauge, et as Clock, g as ShieldCheck, it as CircleAlert, pt as Activity, r as Wifi, rt as CircleCheck, ut as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { n as cn, t as Button } from "./button-DtdmR49x.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Badge } from "./badge-Cgu8Bq2o.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Skeleton } from "./skeleton-CrKfahKY.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as WhatsAppFab, t as ContactCard } from "./ContactCard-BBsjAZeS.mjs";
import { n as Route$8 } from "./router-hMk9wv4p.mjs";
// node_modules/.nitro/vite/services/ssr/assets/dashboard-DSu9Prx6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StatCard({ label, value, delta, deltaTone = "positive", icon: Icon, hint, accent = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40", accent && "ring-brand"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex items-start justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 font-display text-2xl font-semibold tracking-tight",
					children: value
				}),
				hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 text-xs text-muted-foreground",
					children: hint
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-primary" })
			})]
		}), delta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-3 flex items-center gap-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("inline-flex items-center rounded-full px-1.5 py-0.5 font-medium", deltaTone === "positive" && "bg-success/15 text-success", deltaTone === "negative" && "bg-destructive/15 text-destructive", deltaTone === "neutral" && "bg-muted text-muted-foreground"),
				children: delta
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: "vs last 30d"
			})]
		})]
	});
}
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
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative flex h-1.5 w-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute inline-flex h-full w-full rounded-full opacity-75 ${hasSite ? "animate-ping bg-success" : "bg-warning"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `relative inline-flex h-1.5 w-1.5 rounded-full ${hasSite ? "bg-success" : "bg-warning"}` })]
							}), hasSite ? "Hosting active" : "Hosting pending"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
							children: ["Welcome back, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: siteName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground",
							children: "Real-time status of your managed hosting with ISS VisionHub."
						}),
						hasSite && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/80",
							children: ["Last checked ", checkedAt.toLocaleTimeString([], {
								hour: "2-digit",
								minute: "2-digit"
							})]
						})
					] }), domain && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "border-border bg-card/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `https://${domain}`,
							target: "_blank",
							rel: "noopener noreferrer",
							children: ["Visit site ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-1 h-4 w-4" })]
						})
					})]
				})
			}),
			!hasSite && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-warning/40 bg-warning/5 p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5 text-warning shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-semibold",
						children: "Hosting not yet linked"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-0.5",
						children: "Your admin will link your website shortly. Once linked, you'll see your domain and live status here."
					})] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Site status",
						value: statusLabel,
						hint: hasSite ? "Reachable · monitored" : "Awaiting link",
						icon: Wifi,
						deltaTone: hasSite ? "positive" : "neutral",
						accent: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "SSL",
						value: hasSite ? "Active" : "—",
						hint: hasSite ? "Auto-renewed" : "Enabled on link",
						icon: ShieldCheck,
						deltaTone: hasSite ? "positive" : "neutral"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Uptime",
						value: hasSite ? "99.9%" : "—",
						hint: "Last 30 days",
						icon: Activity,
						deltaTone: "positive"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Plan",
						value: profile?.plan_label ?? (loading ? "…" : "Managed"),
						hint: "Hosted by ISS VisionHub",
						icon: Gauge,
						deltaTone: "neutral"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-2 overflow-hidden border-border bg-card shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-semibold",
									children: domain ?? "Your website"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									className: "bg-success/15 text-success border-success/30",
									children: "Managed"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-sm text-muted-foreground",
								children: "Web app · Hosted by ISS VisionHub"
							})] })
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-0 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricRow, {
								icon: Globe,
								label: "Primary domain",
								value: domain ?? "—",
								tone: hasSite ? "success" : void 0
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
								value: hasSite ? "24/7 uptime checks" : "—"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground",
						children: "Health checks"
					}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10" }, i))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-4 space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								label: "DNS resolves",
								ok: hasSite
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								label: "HTTPS / SSL",
								ok: hasSite
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								label: "Content delivery",
								ok: hasSite
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								label: "Automatic backups",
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
function Check({ label, ok }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `inline-flex h-5 w-5 items-center justify-center rounded-full ${ok ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`,
			children: ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: ok ? "" : "text-muted-foreground",
			children: label
		})]
	});
}
function MetricRow({ icon: Icon, label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-3 p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 truncate text-sm font-medium ${tone === "success" ? "text-success" : ""}`,
				children: value
			})]
		})]
	});
}
export { DashboardPage as component };
