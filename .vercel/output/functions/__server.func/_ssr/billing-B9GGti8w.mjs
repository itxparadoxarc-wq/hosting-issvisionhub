import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { W as Globe, at as CircleCheck, b as Send, c as Upload, et as CreditCard, g as ShieldCheck, ht as ArrowDown, i as Wallet, it as CircleDollarSign, l as TriangleAlert, m as Smartphone, nt as Clock, tt as Copy, ut as Check, w as Receipt, z as Landmark } from "../_libs/lucide-react.mjs";
import { a as WhatsAppIcon, n as SadaPayIcon, r as StandardCharteredIcon, t as NayaPayIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { r as cn, t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Textarea } from "./textarea-BBWc-t5D.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, s as DialogTrigger, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useServerFn } from "./createSsrRpc-CpdDZj6v.mjs";
import { f as submitPaymentProof } from "./admin.functions-BK63k09k.mjs";
import { t as ContactCard } from "./ContactCard-Sm48s02g.mjs";
import { r as supportWaLink } from "./contact-CJR20nwm.mjs";
// node_modules/.nitro/vite/services/ssr/assets/billing-B9GGti8w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Table = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
/** Parse free-form details block into copyable key/value pairs. */
function parseDetails(raw) {
	const fields = [];
	const extras = [];
	for (const rawLine of raw.split(/\r?\n/)) {
		const line = rawLine.trim();
		if (!line) continue;
		const m = line.match(/^([^:=]{1,40})[:=]\s*(.+)$/);
		if (m) {
			const key = m[1].trim();
			const value = m[2].trim().replace(/^\[\s*/, "").replace(/\s*\]$/, "").trim();
			if (value) {
				fields.push({
					key,
					value
				});
				continue;
			}
		}
		extras.push(line);
	}
	return {
		fields,
		extra: extras.length ? extras.join("\n") : null
	};
}
function methodIcon(type) {
	const t = type.toLowerCase();
	if (t.includes("naya")) return NayaPayIcon;
	if (t.includes("sada")) return SadaPayIcon;
	if (t.includes("standard") || t.includes("chartered") || t === "sc") return StandardCharteredIcon;
	if (t.includes("bank")) return Landmark;
	if (t.includes("jazz")) return Smartphone;
	if (t.includes("easy") || t.includes("wallet")) return Wallet;
	if (t.includes("wise")) return Send;
	if (t.includes("paypal") || t.includes("stripe") || t.includes("card")) return CreditCard;
	return Globe;
}
function methodTone(type) {
	const t = type.toLowerCase();
	if (t.includes("naya")) return {
		ring: "ring-[#FF5018]/35",
		bg: "bg-[#FF5018]/10",
		fg: "text-[#FF5018]"
	};
	if (t.includes("sada")) return {
		ring: "ring-sky-400/35",
		bg: "bg-sky-500/10",
		fg: "text-sky-300"
	};
	if (t.includes("standard") || t.includes("chartered") || t === "sc") return {
		ring: "ring-emerald-400/35",
		bg: "bg-emerald-500/10",
		fg: "text-emerald-300"
	};
	if (t.includes("jazz")) return {
		ring: "ring-orange-400/30",
		bg: "bg-orange-500/10",
		fg: "text-orange-300"
	};
	if (t.includes("easy")) return {
		ring: "ring-emerald-400/30",
		bg: "bg-emerald-500/10",
		fg: "text-emerald-300"
	};
	if (t.includes("wise")) return {
		ring: "ring-sky-400/30",
		bg: "bg-sky-500/10",
		fg: "text-sky-300"
	};
	if (t.includes("paypal")) return {
		ring: "ring-blue-400/30",
		bg: "bg-blue-500/10",
		fg: "text-blue-300"
	};
	return {
		ring: "ring-primary/30",
		bg: "bg-primary/10",
		fg: "text-primary"
	};
}
function PaymentMethodsList() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [copiedKey, setCopiedKey] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data, error } = await supabase.from("payment_methods").select("*").eq("is_active", true).order("sort_order", { ascending: true });
			if (error) toast.error(error.message);
			setRows(data ?? []);
		})();
	}, []);
	async function copyValue(id, value, label) {
		try {
			await navigator.clipboard.writeText(value);
			setCopiedKey(id);
			toast.success(`${label} copied`);
			setTimeout(() => setCopiedKey((k) => k === id ? null : k), 1500);
		} catch {
			toast.error("Copy failed — select and copy manually");
		}
	}
	if (rows === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40" });
	if (rows.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "how-to-pay-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, {
					className: "h-4 w-4 text-primary",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "how-to-pay-heading",
					className: "font-display text-lg font-semibold",
					children: "How to pay"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: "Select any field to copy. Send proof on WhatsApp for fastest confirmation."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: rows.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentMethodCard, {
				method: m,
				copiedKey,
				onCopy: copyValue
			}, m.id))
		})]
	});
}
function PaymentMethodCard({ method, copiedKey, onCopy }) {
	const parsed = (0, import_react.useMemo)(() => parseDetails(method.details ?? ""), [method.details]);
	const Icon = methodIcon(method.method_type);
	const tone = methodTone(method.method_type);
	const waMsg = `Hi ISS VisionHub, I'm paying via ${method.label}. Please confirm the details.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "border-border bg-card p-5 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tone.bg} ring-1 ring-inset ${tone.ring}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: `h-5 w-5 ${tone.fg}`,
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
						children: method.method_type
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 truncate font-display text-base font-semibold",
						children: method.label
					})]
				})]
			}),
			parsed.fields.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-background/45",
				children: parsed.fields.map((f, i) => {
					const id = `${method.id}:${i}`;
					const copied = copiedKey === id;
					const isMono = /(iban|account|number|#|id|txn|swift|bic|routing|phone|upi|email)/i.test(f.key);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": `Copy ${f.key}: ${f.value}`,
						onClick: () => onCopy(id, f.value, f.key),
						className: "group flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: f.key
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `mt-0.5 truncate text-sm tabular-nums ${isMono ? "font-mono" : "font-medium"}`,
								children: f.value
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: `inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card/70 transition-colors ${copied ? "text-success" : "text-muted-foreground group-hover:text-foreground"}`,
							children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" })
						})]
					}, id);
				})
			}),
			parsed.extra && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs text-muted-foreground",
				children: parsed.extra
			}),
			method.instructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs leading-relaxed text-muted-foreground",
				children: method.instructions
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => onCopy(`${method.id}:all`, method.details, `${method.label} details`),
					className: "h-9 text-xs",
					children: copiedKey === `${method.id}:all` ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), " Copied all"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), " Copy all"] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: supportWaLink(waMsg),
					target: "_blank",
					rel: "noopener noreferrer",
					className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-success/40 bg-success/10 px-3 text-xs font-semibold text-success transition-colors hover:bg-success/15",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
						className: "h-3.5 w-3.5 text-[#25D366]",
						"aria-hidden": "true"
					}), " Send proof"]
				})]
			})
		]
	});
}
function BillingPage() {
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [invoices, setInvoices] = (0, import_react.useState)(null);
	const load = async () => {
		const { data: sess } = await supabase.auth.getSession();
		const uid = sess.session?.user?.id;
		if (!uid) return;
		const [pRes, iRes] = await Promise.all([supabase.from("profiles").select("*").eq("id", uid).maybeSingle(), supabase.from("invoices").select("*").eq("user_id", uid).order("created_at", { ascending: false })]);
		if (pRes.error) toast.error(pRes.error.message);
		if (iRes.error) toast.error(iRes.error.message);
		setProfile(pRes.data ?? null);
		setInvoices(iRes.data ?? []);
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const currency = profile?.currency ?? "PKR";
	const monthlyFormatted = ((profile?.monthly_amount_cents ?? 0) / 100).toLocaleString(void 0, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
	const outstanding = (0, import_react.useMemo)(() => (invoices ?? []).filter((i) => i.status === "pending" || i.status === "failed" || i.status === "overdue"), [invoices]);
	const pastDue = (0, import_react.useMemo)(() => {
		const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		return (invoices ?? []).filter((i) => (i.status === "pending" || i.status === "failed" || i.status === "overdue") && i.due_date && i.due_date < today);
	}, [invoices]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			pastDue.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "flex flex-col gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 sm:flex-row sm:items-center sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
						className: "h-5 w-5 shrink-0 text-destructive",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-semibold text-destructive",
							children: [
								pastDue.length,
								" invoice",
								pastDue.length > 1 ? "s" : "",
								" past due"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-0.5 text-destructive/85",
							children: "Please settle outstanding invoices to keep your hosting active. Message us on WhatsApp if you need assistance."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: supportWaLink("Hi ISS VisionHub, I need help settling an overdue invoice."),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-destructive px-4 text-xs font-semibold text-destructive-foreground hover:opacity-90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
							className: "h-4 w-4 text-[#25D366]",
							"aria-hidden": "true"
						}), "WhatsApp us"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Billing",
				icon: CreditCard,
				title: "Subscription &",
				accent: "payments",
				description: "View your active plan, submit manual transfer references, and track monthly invoices.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "w-full border-border bg-background/60 p-4 sm:w-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDollarSign, {
								className: "h-5 w-5 text-primary",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Monthly plan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-display text-lg font-semibold tabular-nums",
							children: [profile ? `${currency} ${monthlyFormatted}` : "—", profile?.plan_label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-2 text-xs font-normal text-muted-foreground",
								children: ["· ", profile.plan_label]
							})]
						})] })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
							className: "h-4 w-4 text-primary",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Payment method"
						})]
					}), profile?.card_last4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-display text-lg font-semibold capitalize tabular-nums",
							children: [
								profile.card_brand ?? "Card",
								" •••• ",
								profile.card_last4
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Saved on file for monthly billing."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-muted-foreground",
							children: "Invoices can be settled via NayaPay, SadaPay, Standard Chartered, Bank transfer, JazzCash, or Wise."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#payment-methods",
							className: "inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background/50 px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-background",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "h-4 w-4 text-primary",
									"aria-hidden": "true"
								}),
								"View payment channels",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								})
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "h-4 w-4 text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: "Next billing date"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 font-display text-lg font-semibold tabular-nums",
							children: profile?.next_billing_date ? new Date(profile.next_billing_date).toLocaleDateString(void 0, {
								year: "numeric",
								month: "long",
								day: "numeric"
							}) : "Not scheduled"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xs text-muted-foreground",
							children: profile?.billing_status === "past_due" ? "Account is past due — please settle your open invoice." : outstanding.length > 0 ? `${outstanding.length} invoice${outstanding.length > 1 ? "s" : ""} awaiting settlement.` : "All invoices are settled."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "payment-history-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "payment-history-heading",
						className: "font-display text-lg font-semibold",
						children: "Payment history"
					}), invoices && invoices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground tabular-nums",
						children: [
							invoices.length,
							" invoice",
							invoices.length === 1 ? "" : "s"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "overflow-hidden border-border bg-card shadow-card",
					children: invoices === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 p-4",
						children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-12" }, i))
					}) : invoices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-12 text-center text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, {
								className: "mx-auto mb-2.5 h-7 w-7 text-primary",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-foreground",
								children: "No invoices yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Your first invoice will appear here when issued by your account manager."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border md:hidden",
						children: invoices.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-sm font-semibold",
										children: inv.invoice_number
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-0.5 text-xs text-muted-foreground",
										children: [
											inv.description ?? "Monthly hosting",
											" ·",
											" ",
											new Date(inv.created_at).toLocaleDateString()
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceStatus, { status: inv.status })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-sm font-semibold tabular-nums",
									children: [
										inv.currency,
										" ",
										Number(inv.amount).toLocaleString()
									]
								}), inv.status === "pending" || inv.status === "failed" || inv.status === "overdue" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitProofDialog, {
									invoice: inv,
									onDone: load
								}) : inv.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: "Awaiting review"
								}) : null]
							})]
						}, inv.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden overflow-x-auto md:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							className: "border-border hover:bg-transparent",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Invoice" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Description" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "text-right",
									children: "Amount"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "w-40 text-right",
									children: "Action"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: invoices.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							className: "border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "font-mono text-sm",
									children: inv.invoice_number
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "text-sm text-muted-foreground",
									children: inv.description ?? "Monthly hosting"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "text-sm tabular-nums",
									children: new Date(inv.created_at).toLocaleDateString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceStatus, { status: inv.status }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									className: "text-right font-mono tabular-nums",
									children: [
										inv.currency,
										" ",
										Number(inv.amount).toLocaleString()
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "text-right",
									children: inv.status === "pending" || inv.status === "failed" || inv.status === "overdue" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitProofDialog, {
										invoice: inv,
										onDone: load
									}) : inv.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "Awaiting review"
									}) : null
								})
							]
						}, inv.id)) })] })
					})] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "payment-methods",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentMethodsList, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactCard, {
				title: "Billing questions?",
				subject: `Billing help — ${profile?.client_domain ?? "my account"}`,
				prefill: `Hi ISS VisionHub, I have a question about my hosting invoice for ${profile?.client_domain ?? "my site"}.`
			})
		]
	});
}
function InvoiceStatus({ status }) {
	const cls = status === "paid" ? "bg-success/15 text-success border-success/30" : status === "submitted" ? "bg-primary/15 text-primary border-primary/30" : status === "pending" ? "bg-warning/15 text-warning border-warning/30" : status === "overdue" || status === "failed" ? "bg-destructive/15 text-destructive border-destructive/30" : "bg-muted text-muted-foreground border-border";
	const Icon = status === "paid" ? CircleCheck : status === "submitted" ? Upload : Clock;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "h-3 w-3",
				"aria-hidden": "true"
			}),
			" ",
			status
		]
	});
}
function SubmitProofDialog({ invoice, onDone }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [method, setMethod] = (0, import_react.useState)("NayaPay");
	const [reference, setReference] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [refError, setRefError] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const submit = useServerFn(submitPaymentProof);
	const waMsg = `Hi ISS VisionHub, I just paid invoice ${invoice.invoice_number} (${invoice.currency} ${Number(invoice.amount).toLocaleString()}). Reference: ${reference || "<attach screenshot>"}. Method: ${method}.`;
	async function save(e) {
		e.preventDefault();
		setRefError(null);
		if (!reference.trim()) {
			setRefError("Enter your transaction reference / TXID");
			return;
		}
		setSaving(true);
		try {
			await submit({ data: {
				invoice_id: invoice.id,
				payment_method: method,
				payment_reference: reference.trim(),
				note: note.trim() || void 0
			} });
			toast.success("Payment submitted — we will confirm shortly");
			setOpen(false);
			setReference("");
			setNote("");
			onDone();
		} catch (err) {
			toast.error(err.message);
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				className: "h-9 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
					className: "h-3.5 w-3.5",
					"aria-hidden": "true"
				}), " Submit payment"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Submit payment proof" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
			"Invoice ",
			invoice.invoice_number,
			" (",
			invoice.currency,
			" ",
			Number(invoice.amount).toLocaleString(),
			"). Share your transaction reference or send the screenshot on WhatsApp."
		] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: save,
			noValidate: true,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: `pm-method-${invoice.id}`,
					className: "text-xs font-medium",
					children: "Payment method"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: method,
					onValueChange: setMethod,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: `pm-method-${invoice.id}`,
						className: "mt-1.5 h-11 bg-background/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "NayaPay",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" }), " NayaPay (Ibtsam Anser · 0349 9876739)"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "SadaPay",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SadaPayIcon, { className: "h-3.5 w-3.5" }), " SadaPay"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "Standard Chartered",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardCharteredIcon, { className: "h-3.5 w-3.5" }), " Standard Chartered"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "Bank transfer",
							children: "Bank transfer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "JazzCash",
							children: "JazzCash"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "Wise",
							children: "Wise"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "Other",
							children: "Other"
						})
					] })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: `pm-ref-${invoice.id}`,
						className: "text-xs font-medium",
						children: "Transaction reference / TXID *"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `pm-ref-${invoice.id}`,
						value: reference,
						onChange: (e) => {
							setReference(e.target.value);
							if (refError) setRefError(null);
						},
						"aria-invalid": Boolean(refError),
						"aria-describedby": refError ? `pm-ref-err-${invoice.id}` : void 0,
						placeholder: "e.g. TXN-19283746",
						className: "mt-1.5 h-11 bg-background/60 font-mono"
					}),
					refError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: `pm-ref-err-${invoice.id}`,
						className: "mt-1.5 text-xs text-destructive",
						children: refError
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: `pm-note-${invoice.id}`,
					className: "text-xs font-medium",
					children: "Note (optional)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: `pm-note-${invoice.id}`,
					value: note,
					onChange: (e) => setNote(e.target.value),
					rows: 2,
					placeholder: "Anything we should know",
					className: "mt-1.5 bg-background/60"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: supportWaLink(waMsg),
					target: "_blank",
					rel: "noopener noreferrer",
					className: "inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background/50 px-3 py-2 text-xs font-semibold hover:border-primary/40 hover:bg-background",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
						className: "h-4 w-4 text-[#25D366]",
						"aria-hidden": "true"
					}), "Send screenshot on WhatsApp instead"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => setOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: saving,
						className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
						children: saving ? "Submitting…" : "Submit payment"
					})]
				})
			]
		})] })]
	});
}
export { BillingPage as component };
