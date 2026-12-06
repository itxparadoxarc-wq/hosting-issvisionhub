import { t as Card } from "./card-CmoncDWS.mjs";
import { a as WhatsAppIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { E as Phone, K as Facebook, M as Mail, U as Headset, V as Instagram, ft as ArrowUpRight, nt as Clock } from "../_libs/lucide-react.mjs";
import { n as mailtoLink, r as supportWaLink, t as CONTACT } from "./contact-CJR20nwm.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/ContactCard-Sm48s02g.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Client-facing support / contact card.
* Renders WhatsApp, email and phone CTAs backed by the official
* ISS VisionHub channels.
*/
function ContactCard({ title = "Talk to your account team", subject = "Hosting support", prefill, compact = false }) {
	const waHref = supportWaLink(prefill);
	const mailHref = mailtoLink(subject, prefill);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "border-border bg-card p-5 sm:p-6 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headset, {
						className: "h-4 w-4 text-primary",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground",
						children: title
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-muted-foreground",
					children: ["Avg response ", CONTACT.responseTime]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Reach the ISS VisionHub team in minutes — WhatsApp is fastest for billing and domain help."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-2.5 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: waHref,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
								className: "h-4 w-4 shrink-0 text-[#25D366]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-mono text-xs opacity-90",
							children: CONTACT.whatsappNumber
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: mailHref,
						className: "inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "h-4 w-4 text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-mono text-xs text-muted-foreground",
							children: CONTACT.email
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `tel:${CONTACT.phone}`,
						className: "inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								className: "h-4 w-4 text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Call" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-mono text-xs text-muted-foreground",
							children: CONTACT.phone
						})]
					})
				]
			}),
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
						className: "h-3.5 w-3.5 text-primary",
						"aria-hidden": "true"
					}), CONTACT.hours]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4 sm:ml-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: CONTACT.website,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 hover:text-foreground transition-colors",
							children: ["issvisionhub.online ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "h-3 w-3",
								"aria-hidden": "true"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: CONTACT.instagram,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 hover:text-foreground transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), " Instagram"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: CONTACT.facebook,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1 hover:text-foreground transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), " Facebook"]
						})
					]
				})]
			})
		]
	});
}
/**
* Floating WhatsApp launcher — appears on landing + client portal.
*/
function WhatsAppFab({ prefill }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: supportWaLink(prefill),
		target: "_blank",
		rel: "noopener noreferrer",
		"aria-label": "Chat with ISS VisionHub on WhatsApp",
		title: "Chat on WhatsApp",
		className: "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] ring-2 ring-[#25D366]/45 transition-transform duration-150 hover:scale-105 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-6.5 w-6.5" })
	});
}
export { WhatsAppFab as n, ContactCard as t };
