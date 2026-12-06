import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { J as EyeOff, T as Plus, d as Trash2, i as Wallet, q as Eye, z as Landmark } from "../_libs/lucide-react.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Textarea } from "./textarea-BBWc-t5D.mjs";
import { t as Switch } from "./switch-DKxNy7GT.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { a as AlertDialogFooter, i as AlertDialogDescription, n as AlertDialogCancel, o as AlertDialogHeader, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog } from "./alert-dialog-B184w1MK.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/payment-methods-UgSM2Ktq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var METHOD_TYPES = [
	{
		value: "nayapay",
		label: "NayaPay"
	},
	{
		value: "sadapay",
		label: "SadaPay"
	},
	{
		value: "standard-chartered",
		label: "Standard Chartered"
	},
	{
		value: "bank",
		label: "Bank transfer"
	},
	{
		value: "jazzcash",
		label: "JazzCash"
	},
	{
		value: "wise",
		label: "Wise"
	},
	{
		value: "paypal",
		label: "PayPal"
	},
	{
		value: "crypto",
		label: "Crypto"
	},
	{
		value: "other",
		label: "Other"
	}
];
function PaymentMethodsAdmin() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)({
		label: "",
		method_type: "bank",
		details: "",
		instructions: "",
		is_active: true,
		sort_order: 0
	});
	async function load() {
		const { data, error } = await supabase.from("payment_methods").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true });
		if (error) toast.error(error.message);
		setRows(data ?? []);
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	async function save(e) {
		e.preventDefault();
		if (!form.label.trim() || !form.details.trim()) {
			toast.error("Label and details are required");
			return;
		}
		setSaving(true);
		const { error } = await supabase.from("payment_methods").insert({
			label: form.label.trim(),
			method_type: form.method_type,
			details: form.details.trim(),
			instructions: form.instructions.trim() || null,
			is_active: form.is_active,
			sort_order: Number(form.sort_order) || 0
		});
		setSaving(false);
		if (error) return toast.error(error.message);
		toast.success("Payment method added");
		setOpen(false);
		setForm({
			label: "",
			method_type: "bank",
			details: "",
			instructions: "",
			is_active: true,
			sort_order: 0
		});
		load();
	}
	async function toggleActive(m) {
		const { error } = await supabase.from("payment_methods").update({ is_active: !m.is_active }).eq("id", m.id);
		if (error) return toast.error(error.message);
		load();
	}
	async function confirmRemove() {
		if (!deleteTarget) return;
		const { error } = await supabase.from("payment_methods").delete().eq("id", deleteTarget.id);
		if (error) return toast.error(error.message);
		toast.success("Payment method deleted");
		setDeleteTarget(null);
		load();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Payment methods",
				icon: Wallet,
				title: "How clients",
				accent: "pay you",
				description: "Add NayaPay, SadaPay, Standard Chartered, bank, JazzCash, or Wise accounts. Active methods appear on every client's billing page.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => setOpen(true),
					className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), " Add method"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: rows === null ? Array.from({ length: 2 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40" }, i)) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "col-span-full border-border bg-card p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, {
							className: "mx-auto mb-3 h-8 w-8 text-primary",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-semibold",
							children: "No payment methods yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Add your first channel so clients know where to send monthly payments."
						})
					]
				}) : rows.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
									children: m.method_type
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 truncate font-display text-lg font-semibold",
									children: m.label
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									"aria-label": `Toggle visibility for ${m.label}`,
									checked: m.is_active,
									onCheckedChange: () => toggleActive(m)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": `Delete ${m.label}`,
									onClick: () => setDeleteTarget(m),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
										className: "h-4 w-4 text-destructive",
										"aria-hidden": "true"
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-3 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs",
							children: m.details
						}),
						m.instructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: m.instructions
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground",
							children: m.is_active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
								className: "h-3.5 w-3.5 text-success",
								"aria-hidden": "true"
							}), " Visible to clients"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), " Hidden"] })
						})
					]
				}, m.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add payment method" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Clients will see this on their billing page." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: save,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pm-add-label",
									children: "Label"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pm-add-label",
									className: "h-11 bg-background/60",
									placeholder: "e.g. HBL Bank Account",
									value: form.label,
									onChange: (e) => setForm({
										...form,
										label: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pm-add-type",
									children: "Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.method_type,
									onValueChange: (v) => setForm({
										...form,
										method_type: v
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "pm-add-type",
										className: "h-11 bg-background/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: METHOD_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: t.value,
										children: t.label
									}, t.value)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pm-add-details",
									children: "Account details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "pm-add-details",
									className: "bg-background/60 font-mono text-xs",
									rows: 4,
									placeholder: "Account title: ISS VisionHub\nAccount #: 1234-5678-9012\nIBAN: PK00 HABB 0000...",
									value: form.details,
									onChange: (e) => setForm({
										...form,
										details: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pm-add-inst",
									children: "Instructions (optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "pm-add-inst",
									className: "bg-background/60",
									rows: 2,
									placeholder: "Send screenshot of receipt to WhatsApp +92 371 9069998",
									value: form.instructions,
									onChange: (e) => setForm({
										...form,
										instructions: e.target.value
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between rounded-lg border border-border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "pm-add-active",
									className: "cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium",
										children: "Active"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Show to clients on billing page"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									id: "pm-add-active",
									checked: form.is_active,
									onCheckedChange: (v) => setForm({
										...form,
										is_active: v
									})
								})]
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
									className: "bg-gradient-brand font-semibold text-primary-foreground",
									children: saving ? "Saving…" : "Save method"
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleteTarget,
				onOpenChange: (o) => {
					if (!o) setDeleteTarget(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete \"",
					deleteTarget?.label,
					"\"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Clients will no longer see this payment method on their billing page." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "destructive",
					onClick: confirmRemove,
					children: "Delete method"
				})] })] })
			})
		]
	});
}
export { PaymentMethodsAdmin as component };
