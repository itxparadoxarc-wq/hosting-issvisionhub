import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Rocket, L as LifeBuoy, M as Mail, U as Globe, W as Gauge, ct as Check, dt as ArrowRight, g as ShieldCheck, pt as Activity, t as Zap, y as Server } from "../_libs/lucide-react.mjs";
import { t as Logo } from "./Logo-Dku1EAzM.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { n as WhatsAppFab } from "./ContactCard-BBsjAZeS.mjs";
import { n as mailtoLink, t as CONTACT } from "./contact-CJR20nwm.mjs";
import { t as HOSTING_PLANS } from "./plans-DwNwduK1.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DzGSp7Bd.js
var import_jsx_runtime = require_jsx_runtime();
function LandingPage() {
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[80vh]",
				style: { backgroundImage: "var(--gradient-glow)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "hidden items-center gap-8 text-sm text-muted-foreground md:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#features",
								className: "hover:text-foreground transition-colors",
								children: "Features"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#plans",
								className: "hover:text-foreground transition-colors",
								children: "Plans"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://issvisionhub.online",
								target: "_blank",
								rel: "noreferrer",
								className: "hover:text-foreground transition-colors",
								children: "Company"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/auth",
						className: "inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-brand px-5 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]",
						children: ["Sign in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative z-10 mx-auto max-w-5xl px-6 pt-16 pb-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-muted-foreground backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-gradient-brand" }), "White-label managed hosting"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl",
						children: [
							"Deploy at the speed of ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "vision"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-6 max-w-2xl text-lg text-muted-foreground",
						children: "ISS VisionHub delivers premium managed hosting for your website — enterprise infrastructure, wrapped in your brand."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap items-center justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#plans",
							className: "inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-brand px-7 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]",
							children: ["View plans ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							className: "inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card/60 px-7 text-sm font-medium backdrop-blur hover:border-primary/40",
							children: "Sign in to portal"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "features",
				className: "relative z-10 mx-auto max-w-7xl px-6 pb-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: [
						{
							icon: Rocket,
							title: "Instant deployments",
							body: "Push and ship globally in seconds with edge-optimized builds."
						},
						{
							icon: ShieldCheck,
							title: "Automatic SSL",
							body: "Free, auto-renewing certificates across every custom domain."
						},
						{
							icon: Globe,
							title: "Custom domains",
							body: "Bring your brand — connect any domain with a single click."
						},
						{
							icon: Gauge,
							title: "Real-time metrics",
							body: "Bandwidth, response times and Core Web Vitals in one view."
						},
						{
							icon: Server,
							title: "Managed infrastructure",
							body: "We handle uptime, scaling and backups. You focus on your product."
						},
						{
							icon: Mail,
							title: "Email notifications",
							body: "Transactional email API with daily and monthly send limits managed for you."
						}
					].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "h-5 w-5 text-primary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-semibold",
								children: f.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: f.body
							})
						]
					}, f.title))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "plans",
				className: "relative z-10 mx-auto max-w-7xl px-6 pb-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-3 w-3" }), " Simple, transparent pricing"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-4 font-display text-4xl font-semibold tracking-tight",
							children: ["Choose your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "plan"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-3 max-w-2xl text-muted-foreground",
							children: "Pick a plan and complete checkout in under a minute — card or Easypaisa."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4",
					children: HOSTING_PLANS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: `relative flex flex-col border-border bg-card/60 p-6 backdrop-blur ${p.highlight ? "border-primary/50 shadow-glow" : ""}`,
						children: [
							p.highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[oklch(0.14_0.03_250)]",
								children: "Most popular"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl font-semibold",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: p.tagline
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-baseline gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl font-semibold",
									children: p.priceLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground",
									children: p.cadence
								})]
							}),
							p.slug === "email-notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: "+ applicable tax"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 space-y-2 text-sm flex-1",
								children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: f
									})]
								}, f))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: `mt-6 w-full ${p.highlight ? "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow" : ""}`,
								variant: p.highlight ? "default" : "outline",
								onClick: () => {
									if (p.priceMonthly === 0) {
										window.location.href = mailtoLink(`Enterprise plan inquiry`, `Hi ISS VisionHub, I am interested in the Enterprise plan.`);
										return;
									}
									navigate({
										to: "/checkout",
										search: { plan: p.slug }
									});
								},
								children: p.priceMonthly === 0 ? "Contact sales" : `Buy ${p.name}`
							})
						]
					}, p.slug))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-10 border-t border-border bg-background/60 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground sm:flex-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://wa.me/${CONTACT.whatsappDigits}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "hover:text-foreground",
								children: ["WhatsApp ", CONTACT.whatsappNumber]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: mailtoLink(),
								className: "hover:text-foreground",
								children: CONTACT.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" ISS VisionHub · Turning Vision into Success"
						] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFab, { prefill: "Hi ISS VisionHub! I'd like to learn about your hosting plans." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "hidden" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LifeBuoy, { className: "hidden" })
		]
	});
}
export { LandingPage as component };
