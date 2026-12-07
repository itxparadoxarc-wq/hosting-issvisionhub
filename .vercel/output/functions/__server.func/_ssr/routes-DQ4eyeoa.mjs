import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as Rocket, F as Lock, G as Gauge, I as LoaderCircle, M as Mail, W as Globe, at as CircleCheck, ft as ArrowUpRight, g as ShieldCheck, gt as Activity, j as Menu, lt as ChevronDown, p as Sparkles, pt as ArrowRight, ut as Check, y as Server } from "../_libs/lucide-react.mjs";
import { a as Logo } from "./router-FHc-wA7F.mjs";
import { a as WhatsAppIcon, n as SadaPayIcon, r as StandardCharteredIcon, t as NayaPayIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { r as cn, t as Button } from "./button-Dzepmjct.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Textarea } from "./textarea-BBWc-t5D.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, o as SheetTrigger, r as SheetDescription, t as Sheet } from "./sheet-DK0yE7gG.mjs";
import { a as AccordionTrigger$1, i as AccordionItem$1, n as AccordionContent$1, r as AccordionHeader, t as Accordion$1, y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as WhatsAppFab } from "./ContactCard-Sm48s02g.mjs";
import { n as mailtoLink, r as supportWaLink, t as CONTACT } from "./contact-CJR20nwm.mjs";
import { t as HOSTING_PLANS } from "./plans-CelUbJkt.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DQ4eyeoa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Accordion$1;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionItem$1, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger$1, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = AccordionTrigger$1.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent$1, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = AccordionContent$1.displayName;
var CAPABILITIES = [
	{
		icon: Rocket,
		title: "Instant deployments",
		body: "Ship updates across a global edge network with zero downtime and sub-second build propagation."
	},
	{
		icon: ShieldCheck,
		title: "Automatic SSL",
		body: "Managed TLS certificates provisioned and renewed automatically on every connected custom domain."
	},
	{
		icon: Globe,
		title: "Custom domains",
		body: "Connect your primary brand domain cleanly with verified DNS routing and health monitoring."
	},
	{
		icon: Gauge,
		title: "Real-time metrics",
		body: "Track site reachability, SSL status, uptime checks, and billing history from one portal."
	},
	{
		icon: Server,
		title: "Managed infrastructure",
		body: "We handle uptime, scaling, backups, and incident response while you stay focused on growth."
	},
	{
		icon: Mail,
		title: "Email notifications",
		body: "Managed transactional email API powered by ISS VisionHub with tracked delivery, custom sending domains, and webhook support."
	}
];
var ONBOARDING_STEPS = [
	{
		step: "01",
		title: "Choose a plan and pay",
		body: "Pick your hosting or Email API plan and complete checkout via NayaPay manual transfer or SadaPay, NayaPay, and Standard Chartered cards."
	},
	{
		step: "02",
		title: "Activate your portal",
		body: "Receive your one-time access code via email or WhatsApp and set your own password in seconds."
	},
	{
		step: "03",
		title: "Go live and monitor",
		body: "We link your custom domain and SSL while you track uptime, health checks, and invoices in one place."
	}
];
var FAQS = [
	{
		q: "Which payment methods are accepted at checkout?",
		a: "You can pay directly via NayaPay manual transfer (instant WhatsApp confirmation) or with SadaPay, NayaPay, and Standard Chartered debit/credit cards."
	},
	{
		q: "How do I receive my portal access after paying?",
		a: "Once your payment is confirmed, our team issues a one-time activation code to your email and WhatsApp. Use it on the Sign In page under Activate Account to set your password."
	},
	{
		q: "What is the Email Notifications plan for?",
		a: "It gives your website or app a managed transactional email API powered by ISS VisionHub, including up to 100 emails/day, 3,000/month, 3 sending domains, webhooks, and SDK keys."
	},
	{
		q: "How fast does ISS VisionHub support respond?",
		a: `Our team is available ${CONTACT.hours} with an average response time under ${CONTACT.responseTime} on WhatsApp.`
	}
];
function LandingPage() {
	const navigate = useNavigate();
	const displayPlans = HOSTING_PLANS;
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	const [enterprisePlan, setEnterprisePlan] = (0, import_react.useState)(null);
	function handleSelectPlan(plan) {
		if (plan.priceMonthly === 0) {
			setEnterprisePlan(plan);
			return;
		}
		navigate({
			to: "/checkout",
			search: { plan: plan.slug }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-x-clip bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-grid-pattern opacity-45",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[760px]",
				style: { backgroundImage: "var(--gradient-glow)" },
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-border bg-background/95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { asLink: true }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": "Main navigation",
							className: "hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#features",
									className: "transition-colors hover:text-foreground",
									children: "Features"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#how-it-works",
									className: "transition-colors hover:text-foreground",
									children: "How it works"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#plans",
									className: "transition-colors hover:text-foreground",
									children: "Plans"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#faq",
									className: "transition-colors hover:text-foreground",
									children: "FAQ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: CONTACT.website,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1 transition-colors hover:text-foreground",
									children: ["issvisionhub.online", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/checkout",
									search: { plan: "business" },
									className: "hidden h-9 items-center rounded-lg border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 sm:inline-flex",
									children: "Checkout"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/auth",
									className: "inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-brand px-3 text-xs font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4 sm:text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Portal sign in" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
									open: mobileMenuOpen,
									onOpenChange: setMobileMenuOpen,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											size: "icon",
											className: "md:hidden h-9 w-9 border-border bg-card",
											"aria-label": "Open navigation menu",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
										side: "right",
										className: "w-[min(85vw,320px)] border-l border-border bg-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
												className: "text-left",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
													className: "font-display",
													children: "ISS VisionHub"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Managed Hosting & Client Portal" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
												"aria-label": "Mobile navigation",
												className: "mt-6 flex flex-col gap-1",
												children: [
													[
														{
															href: "#features",
															label: "Features"
														},
														{
															href: "#how-it-works",
															label: "How it works"
														},
														{
															href: "#plans",
															label: "Plans & pricing"
														},
														{
															href: "#faq",
															label: "FAQ"
														}
													].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: item.href,
														onClick: () => setMobileMenuOpen(false),
														className: "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground hover:bg-muted",
														children: item.label
													}, item.href)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
														to: "/checkout",
														search: { plan: "business" },
														onClick: () => setMobileMenuOpen(false),
														className: "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground hover:bg-muted",
														children: "Start checkout"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: CONTACT.website,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Main website (issvisionhub.online)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
															className: "h-4 w-4",
															"aria-hidden": "true"
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-6 border-t border-border pt-5 space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													asChild: true,
													className: "w-full h-11 bg-gradient-brand text-primary-foreground font-semibold shadow-glow",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
														to: "/auth",
														onClick: () => setMobileMenuOpen(false),
														children: "Sign in to portal"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: supportWaLink("Hi ISS VisionHub! I'd like help choosing a hosting plan."),
													target: "_blank",
													rel: "noopener noreferrer",
													className: "inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
														className: "h-4 w-4 text-[#25D366]",
														"aria-hidden": "true"
													}), "WhatsApp support"]
												})]
											})
										]
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "relative z-10 pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: CONTACT.website,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2 w-2 rounded-full bg-gradient-brand",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official hosting arm of issvisionhub.online" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "h-3.5 w-3.5 text-primary",
											"aria-hidden": "true"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl",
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
									className: "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
									children: "Enterprise-grade managed hosting and transactional email infrastructure by ISS VisionHub — wrapped in your brand with transparent PKR billing and live support."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#plans",
										className: "inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-brand px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Explore hosting plans" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/auth",
										className: "inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-card/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
										children: "Client portal sign in"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
												className: "h-4 w-4 text-primary",
												"aria-hidden": "true"
											}), "Auto-renewed SSL included"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
												className: "h-4 w-4 text-[#25D366]",
												"aria-hidden": "true"
											}), "5-min WhatsApp response"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex flex-wrap items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
													className: "h-3.5 w-3.5 text-primary mr-0.5",
													"aria-hidden": "true"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SadaPayIcon, { className: "h-3.5 w-3.5" }), " SadaPay"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" }), " NayaPay"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardCharteredIcon, { className: "h-3.5 w-3.5" }), " Standard Chartered"]
												})
											]
										})
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "relative overflow-hidden rounded-3xl border-border bg-gradient-surface p-6 shadow-elevated",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute inset-0",
									style: { backgroundImage: "var(--gradient-glow)" },
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-border pb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "relative flex h-2.5 w-2.5",
													"aria-hidden": "true",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-success" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold text-foreground",
													children: "Managed Infrastructure"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-mono text-[11px] text-muted-foreground",
													children: "hosting.issvisionhub.online"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success",
												children: "All systems operational"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-border bg-background/55 p-3.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] font-medium text-muted-foreground",
														children: "Uptime SLA"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-1 font-display text-2xl font-semibold tabular-nums",
														children: "99.9%"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-0.5 text-[11px] text-success",
														children: "24/7 active checks"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-border bg-background/55 p-3.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] font-medium text-muted-foreground",
														children: "Starting at"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-1 font-display text-2xl font-semibold tabular-nums",
														children: "PKR 2,250"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-0.5 text-[11px] text-muted-foreground",
														children: "Email API & Web Hosting"
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2.5 rounded-xl border border-border bg-background/55 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
												children: "Included on every managed site"
											}), [
												"Edge DNS & automatic HTTPS certificates",
												"Client portal access for uptime & invoices",
												"Guided onboarding via WhatsApp or email"
											].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-xs text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
													className: "h-4 w-4 shrink-0 text-primary",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
											}, item))]
										})
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "features",
						className: "mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-2xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), "Infrastructure stack"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
									children: [
										"Everything required to keep your site",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gradient-brand",
											children: "fast and online"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-base text-muted-foreground",
									children: "Built for agencies, businesses, and stores served by ISS VisionHub — zero server babysitting required."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
							children: CAPABILITIES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "group relative overflow-hidden rounded-2xl border-border bg-card p-6 shadow-card transition-colors hover:border-primary/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, {
											className: "h-5 w-5 text-primary",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold text-foreground",
										children: f.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm leading-relaxed text-muted-foreground",
										children: f.body
									})
								]
							}, f.title))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "how-it-works",
						className: "mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border bg-gradient-surface p-6 sm:p-10 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-[0.14em] text-primary",
									children: "Onboarding workflow"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl",
									children: "From checkout to live portal in three steps"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/checkout",
									search: { plan: "business" },
									className: "inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4",
									children: ["Start with Business plan ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid gap-6 md:grid-cols-3",
								children: ONBOARDING_STEPS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-border bg-background/55 p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono text-xs font-bold tracking-wider text-primary",
											children: ["STEP ", s.step]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-display text-lg font-semibold text-foreground",
											children: s.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-muted-foreground",
											children: s.body
										})
									]
								}, s.step))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "plans",
						className: "mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), "Simple, transparent pricing"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
									children: ["Choose your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient-brand",
										children: "plan"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-3 max-w-2xl text-base text-muted-foreground",
									children: "Select a managed hosting tier or Email API add-on and complete checkout in under a minute — card or NayaPay transfer."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: "All paid plans are billed in PKR · NayaPay: 0% tax · Card: + PKR 300 processing fee, shown upfront before payment."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4",
							children: displayPlans.map((p) => {
								const isEmail = p.slug === "email-notifications";
								const isEnterprise = p.priceMonthly === 0;
								const isBest = Boolean(p.highlight || isEmail);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: `relative flex flex-col border-border bg-card p-6 transition-colors ${isBest ? "border-primary/70 ring-brand bg-gradient-surface shadow-elevated" : "shadow-card hover:border-primary/35"}`,
									children: [
										isBest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gradient-brand px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-glow",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
												className: "h-3 w-3",
												"aria-hidden": "true"
											}), p.badge ?? "Best plan"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `rounded-md border px-2 py-0.5 text-[11px] font-medium ${isBest ? "border-primary/35 bg-primary/10 text-primary" : "border-border bg-background/60 text-muted-foreground"}`,
												children: isEmail ? "ISS VisionHub Email API" : isEnterprise ? "Custom SLA" : "Managed Hosting"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 font-display text-xl font-semibold text-foreground",
											children: p.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 min-h-[2.5rem] text-sm leading-snug text-muted-foreground",
											children: p.tagline
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-5 border-y border-border py-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-baseline gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-3xl font-semibold tracking-tight tabular-nums text-foreground",
													children: p.priceLabel
												}), p.cadence && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm text-muted-foreground",
													children: p.cadence
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-1 text-xs text-muted-foreground",
												children: isEnterprise ? "Tailored volume & dedicated SLA" : "NayaPay 0% tax · Card + PKR 300 fee"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-5 flex-1 space-y-2.5 text-sm",
											children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: "mt-0.5 h-4 w-4 shrink-0 text-primary",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: f
												})]
											}, f))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "lg",
											className: `mt-6 h-11 w-full ${isBest ? "bg-gradient-brand font-semibold text-primary-foreground shadow-glow hover:opacity-95" : "border-border bg-background/50 hover:border-primary/50 hover:bg-background"}`,
											variant: isBest ? "default" : "outline",
											onClick: () => handleSelectPlan(p),
											children: [isEnterprise ? "Request custom quote" : `Choose ${p.name}`, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
												className: "h-4 w-4",
												"aria-hidden": "true"
											})]
										})
									]
								}, p.slug);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "faq",
						className: "mx-auto max-w-4xl px-4 pb-8 sm:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-semibold tracking-tight sm:text-3xl",
								children: "Frequently asked questions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Everything you need to know about billing, activation, and support."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "mt-8 border-border bg-card px-5 py-2 sm:px-6 shadow-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
								type: "single",
								collapsible: true,
								className: "w-full",
								children: FAQS.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
									value: `faq-${idx}`,
									className: "border-border last:border-b-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
										className: "py-4 text-left font-display text-sm sm:text-base font-medium hover:no-underline hover:text-primary",
										children: item.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
										className: "pb-4 text-sm leading-relaxed text-muted-foreground",
										children: item.a
									})]
								}, item.q))
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-10 border-t border-border bg-sidebar",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-4 py-12 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { asLink: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-muted-foreground",
									children: "Managed web hosting, SSL automation, and transactional email delivery — powered by ISS VisionHub."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold uppercase tracking-wider text-foreground",
								children: "Hosting Portal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#features",
										className: "hover:text-foreground transition-colors",
										children: "Infrastructure features"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#plans",
										className: "hover:text-foreground transition-colors",
										children: "Plans & pricing"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/checkout",
										search: { plan: "business" },
										className: "hover:text-foreground transition-colors",
										children: "Checkout"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/auth",
										className: "hover:text-foreground transition-colors",
										children: "Client sign in"
									}) })
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold uppercase tracking-wider text-foreground",
								children: "ISS VisionHub"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: CONTACT.website,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 hover:text-foreground transition-colors",
										children: ["Main website ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: CONTACT.instagram,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "hover:text-foreground transition-colors",
										children: "Instagram"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: CONTACT.facebook,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "hover:text-foreground transition-colors",
										children: "Facebook"
									}) })
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold uppercase tracking-wider text-foreground",
								children: "Direct Support"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: supportWaLink("Hi ISS VisionHub! I have a question about hosting plans."),
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1.5 hover:text-foreground transition-colors",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
												className: "h-3.5 w-3.5 text-[#25D366]",
												"aria-hidden": "true"
											}),
											"WhatsApp ",
											CONTACT.whatsappNumber
										]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: mailtoLink(),
										className: "hover:text-foreground transition-colors",
										children: CONTACT.email
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "text-xs",
										children: CONTACT.hours
									})
								]
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 pb-16 text-xs text-muted-foreground sm:flex-row sm:items-center sm:pb-0 sm:pr-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" ISS VisionHub · Turning Vision into Success"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accepted:" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded border border-border bg-card/60 px-2 py-0.5 text-[11px] font-medium text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SadaPayIcon, { className: "h-3 w-3" }), " SadaPay"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded border border-border bg-card/60 px-2 py-0.5 text-[11px] font-medium text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3 w-3" }), " NayaPay"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded border border-border bg-card/60 px-2 py-0.5 text-[11px] font-medium text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardCharteredIcon, { className: "h-3 w-3" }), " Standard Chartered"]
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseQuoteDialog, {
				plan: enterprisePlan,
				onClose: () => setEnterprisePlan(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFab, { prefill: "Hi ISS VisionHub! I'd like to learn about your hosting plans." })
		]
	});
}
function EnterpriseQuoteDialog({ plan, onClose }) {
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [company, setCompany] = (0, import_react.useState)("");
	const [website, setWebsite] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submitQuote(e) {
		e.preventDefault();
		if (!plan) return;
		if (!fullName.trim() || !email.trim()) {
			toast.error("Please enter your full name and email address.");
			return;
		}
		setBusy(true);
		const { error } = await supabase.from("plan_requests").insert({
			full_name: fullName.trim(),
			email: email.trim(),
			company: company.trim() || null,
			website: website.trim() || null,
			plan: plan.name,
			message: message.trim() || null
		});
		setBusy(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Enterprise inquiry sent — our team will reply shortly.");
		setFullName("");
		setEmail("");
		setCompany("");
		setWebsite("");
		setMessage("");
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: !!plan,
		onOpenChange: (open) => {
			if (!open) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				className: "font-display",
				children: [
					"Request ",
					plan?.name ?? "Enterprise",
					" quote"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Share your requirements and our engineers will tailor a custom SLA and hosting setup." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submitQuote,
				className: "space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "eq-name",
							className: "text-xs font-medium",
							children: "Full name *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "eq-name",
							autoComplete: "name",
							required: true,
							className: "mt-1.5 h-11 bg-background/60",
							placeholder: "Ali Khan",
							value: fullName,
							onChange: (e) => setFullName(e.target.value)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "eq-email",
							className: "text-xs font-medium",
							children: "Work email *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "eq-email",
							type: "email",
							autoComplete: "email",
							required: true,
							className: "mt-1.5 h-11 bg-background/60",
							placeholder: "you@company.com",
							value: email,
							onChange: (e) => setEmail(e.target.value)
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "eq-company",
							className: "text-xs font-medium",
							children: "Company (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "eq-company",
							autoComplete: "organization",
							className: "mt-1.5 h-11 bg-background/60",
							placeholder: "Acme Pvt Ltd",
							value: company,
							onChange: (e) => setCompany(e.target.value)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "eq-website",
							className: "text-xs font-medium",
							children: "Website (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "eq-website",
							autoComplete: "url",
							className: "mt-1.5 h-11 bg-background/60",
							placeholder: "yourdomain.com",
							value: website,
							onChange: (e) => setWebsite(e.target.value)
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "eq-message",
						className: "text-xs font-medium",
						children: "Traffic, sites, or SLA requirements (optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "eq-message",
						rows: 3,
						className: "mt-1.5 bg-background/60",
						placeholder: "Number of websites, expected monthly traffic, custom compliance needs...",
						value: message,
						onChange: (e) => setMessage(e.target.value)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/40 px-3 py-2.5 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prefer instant chat?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: supportWaLink("Hi ISS VisionHub, I'd like to discuss the Enterprise hosting plan."),
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
									className: "h-3.5 w-3.5 text-[#25D366]",
									"aria-hidden": "true"
								}), "WhatsApp"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: mailtoLink("Enterprise plan inquiry", "Hi ISS VisionHub, I am interested in the Enterprise plan."),
								className: "font-semibold text-primary hover:underline",
								children: "Email sales"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
							children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-4 w-4 animate-spin",
								"aria-hidden": "true"
							}), "Sending…"] }) : "Send request"
						})]
					})
				]
			})]
		})
	});
}
export { LandingPage as component };
