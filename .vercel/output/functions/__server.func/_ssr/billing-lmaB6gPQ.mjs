import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { $ as Copy, Q as CreditCard, U as Globe, b as Send, c as Upload, ct as Check, et as Clock, g as ShieldCheck, i as Wallet, j as MessageCircle, l as TriangleAlert, m as Smartphone, nt as CircleDollarSign, rt as CircleCheck, w as Receipt, z as Landmark } from "../_libs/lucide-react.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { n as cn, t as Button } from "./button-DtdmR49x.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { t as Textarea } from "./textarea-DxbXaXb6.mjs";
import { t as Skeleton } from "./skeleton-CrKfahKY.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, s as DialogTrigger, t as Dialog } from "./dialog-DbcVEkhU.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useServerFn } from "./createSsrRpc-tzXmnsAM.mjs";
import { d as submitPaymentProof } from "./admin.functions-ChY7Ktjc.mjs";
import { t as ContactCard } from "./ContactCard-BBsjAZeS.mjs";
import { r as supportWaLink } from "./contact-CJR20nwm.mjs";
// node_modules/.nitro/vite/services/ssr/assets/billing-lmaB6gPQ.js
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
/** Parse free-form details block into copyable key/value pairs.
*  Supports lines like: "Account #: [ 12345 ]", "IBAN: PK12...", or "Key = value". */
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
	if (t.includes("bank")) return Landmark;
	if (t.includes("jazz")) return Smartphone;
	if (t.includes("easy")) return Wallet;
	if (t.includes("wise")) return Send;
	if (t.includes("paypal") || t.includes("stripe") || t.includes("card")) return CreditCard;
	return Globe;
}
function methodTone(type) {
	const t = type.toLowerCase();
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
			toast.error("Copy failed — long-press to copy manually");
		}
	}
	if (rows === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40" });
	if (rows.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "h-4 w-4 text-primary" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-semibold",
				children: "How to pay"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-2 text-[11px] text-muted-foreground",
				children: "Tap any value to copy. Send proof on WhatsApp for the fastest confirmation."
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 md:grid-cols-2",
		children: rows.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentMethodCard, {
			method: m,
			copiedKey,
			onCopy: copyValue
		}, m.id))
	})] });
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
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${tone.fg}` })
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
				className: "mt-4 divide-y divide-border rounded-xl border border-border bg-background/40 overflow-hidden",
				children: parsed.fields.map((f, i) => {
					const id = `${method.id}:${i}`;
					const copied = copiedKey === id;
					const isMono = /(iban|account|number|#|id|txn|swift|bic|routing|iban|phone|upi|email)/i.test(f.key);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onCopy(id, f.value, f.key),
						className: "group flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors hover:bg-background/70 active:bg-background",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: f.key
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `mt-0.5 truncate text-sm ${isMono ? "font-mono" : "font-medium"}`,
								children: f.value
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: `inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card/60 transition-colors ${copied ? "text-success" : "text-muted-foreground group-hover:text-foreground"}`,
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
					className: "h-8 text-xs",
					children: copiedKey === `${method.id}:all` ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1.5 h-3.5 w-3.5" }), " Copied all"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "mr-1.5 h-3.5 w-3.5" }), " Copy all"] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: supportWaLink(waMsg),
					target: "_blank",
					rel: "noopener noreferrer",
					className: "inline-flex h-8 items-center gap-1.5 rounded-md border border-success/40 bg-success/10 px-3 text-xs font-semibold text-success hover:bg-success/15",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), " Send proof"]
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
	const monthly = ((profile?.monthly_amount_cents ?? 0) / 100).toFixed(2);
	const outstanding = (0, import_react.useMemo)(() => (invoices ?? []).filter((i) => i.status === "pending" || i.status === "failed" || i.status === "overdue"), [invoices]);
	const pastDue = (0, import_react.useMemo)(() => {
		const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		return (invoices ?? []).filter((i) => (i.status === "pending" || i.status === "failed" || i.status === "overdue") && i.due_date && i.due_date < today);
	}, [invoices]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			pastDue.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-destructive/40 bg-destructive/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-destructive shrink-0" }),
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
							className: "text-destructive/80 mt-0.5",
							children: "Please settle outstanding invoices to keep your hosting active. Contact us on WhatsApp if you need help."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: supportWaLink("Hi ISS VisionHub, I need help settling an overdue invoice."),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 rounded-lg bg-destructive px-3 py-2 text-xs font-semibold text-destructive-foreground hover:opacity-90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " WhatsApp us"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0",
					style: { backgroundImage: "var(--gradient-glow)" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-3 w-3" }), " Billing"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
							children: ["Subscription & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "payments"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground max-w-2xl",
							children: "Your hosting is billed monthly and charged automatically to the card we hold on file."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "w-full sm:w-auto border-border bg-card/60 p-4 backdrop-blur",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDollarSign, { className: "h-5 w-5 text-primary" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
								children: "Monthly plan"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-display text-lg font-semibold",
								children: [profile ? `${currency} ${monthly}` : "—", profile?.plan_label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-2 text-xs text-muted-foreground",
									children: ["· ", profile.plan_label]
								})]
							})] })]
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Payment method"
						})]
					}), profile?.card_last4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-display text-lg font-semibold capitalize",
							children: [
								profile.card_brand ?? "Card",
								" •••• ",
								profile.card_last4
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Charged automatically each month."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground",
								children: "No card on file yet."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								disabled: true,
								className: "w-full",
								variant: "outline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-2 h-4 w-4" }), " Add card (coming soon)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-muted-foreground",
								children: "Secure card capture is being connected. Your admin will notify you when it's live."
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: "Next charge"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 font-display text-lg font-semibold",
							children: profile?.next_billing_date ? new Date(profile.next_billing_date).toLocaleDateString(void 0, {
								year: "numeric",
								month: "long",
								day: "numeric"
							}) : "Not scheduled"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xs text-muted-foreground",
							children: profile?.billing_status === "past_due" ? "Account is past due — please update your card." : outstanding.length > 0 ? `${outstanding.length} invoice${outstanding.length > 1 ? "s" : ""} awaiting settlement.` : "All invoices settled. You're all set."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex items-center justify-between",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: "Payment history"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border bg-card shadow-card",
				children: invoices === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 space-y-2",
					children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-12" }, i))
				}) : invoices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-12 text-center text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "mx-auto mb-2 h-6 w-6 text-primary" }), "No invoices yet — your first invoice will appear here on the billing date."]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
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
								className: "text-right w-40",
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
								className: "text-sm",
								children: new Date(inv.created_at).toLocaleDateString()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceStatus, { status: inv.status }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "text-right font-mono",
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
									className: "text-[11px] text-muted-foreground",
									children: "Awaiting review"
								}) : null
							})
						]
					}, inv.id)) })] })
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentMethodsList, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactCard, {
				title: "Billing questions?",
				subject: `Billing help — ${profile?.client_domain ?? "my account"}`,
				prefill: `Hi ISS VisionHub, I have a question about my hosting invoice for ${profile?.client_domain ?? "my site"}.`
			})
		]
	});
}
function InvoiceStatus({ status }) {
	const cls = status === "paid" ? "bg-success/15 text-success border-success/30" : status === "submitted" ? "bg-primary/15 text-primary border-primary/30" : status === "pending" ? "bg-warning/15 text-warning border-warning/30" : status === "overdue" ? "bg-destructive/15 text-destructive border-destructive/30" : status === "failed" ? "bg-destructive/15 text-destructive border-destructive/30" : "bg-muted text-muted-foreground border-border";
	const Icon = status === "paid" ? CircleCheck : status === "submitted" ? Upload : Clock;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }),
			" ",
			status
		]
	});
}
function SubmitProofDialog({ invoice, onDone }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [method, setMethod] = (0, import_react.useState)("Bank transfer");
	const [reference, setReference] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const submit = useServerFn(submitPaymentProof);
	const waMsg = `Hi ISS VisionHub, I just paid invoice ${invoice.invoice_number} (${invoice.currency} ${Number(invoice.amount).toLocaleString()}). Reference: ${reference || "<attach screenshot>"}. Method: ${method}.`;
	async function save() {
		if (!reference.trim()) return toast.error("Enter your transaction reference / TXID");
		setSaving(true);
		try {
			await submit({ data: {
				invoice_id: invoice.id,
				payment_method: method,
				payment_reference: reference.trim(),
				note: note || void 0
			} });
			toast.success("Payment submitted — we'll confirm shortly");
			setOpen(false);
			setReference("");
			setNote("");
			onDone();
		} catch (e) {
			toast.error(e.message);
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
				className: "h-8 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-1.5 h-3.5 w-3.5" }), " Submit payment"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Submit payment proof" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Paid this invoice? Share the reference so we can confirm it. Or send the screenshot on WhatsApp for the fastest turnaround." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Payment method" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: method,
						onChange: (e) => setMethod(e.target.value),
						className: "w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Bank transfer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "JazzCash" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Easypaisa" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Wise" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Other" })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Transaction reference / TXID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: reference,
						onChange: (e) => setReference(e.target.value),
						placeholder: "e.g. TXN-19283746"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Note (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: note,
						onChange: (e) => setNote(e.target.value),
						rows: 2,
						placeholder: "Anything we should know"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: supportWaLink(waMsg),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-2 text-xs font-semibold hover:bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-success" }), " Send proof on WhatsApp"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: save,
				disabled: saving,
				className: "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold",
				children: saving ? "Submitting…" : "Submit payment"
			})] })
		] })]
	});
}
export { BillingPage as component };
