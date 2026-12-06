import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as Package, D as Pencil, S as Save, T as Plus, d as Trash2, f as Star } from "../_libs/lucide-react.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { t as Textarea } from "./textarea-DxbXaXb6.mjs";
import { t as Switch } from "./switch-CaP-30UK.mjs";
import { t as Skeleton } from "./skeleton-CrKfahKY.mjs";
import { t as Badge } from "./badge-Cgu8Bq2o.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DbcVEkhU.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/plans-DRIdECBL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyForm = {
	slug: "",
	name: "",
	tagline: "",
	price_label: "",
	price_monthly: "0",
	currency: "PKR",
	cadence: "/month",
	features: "",
	highlight: false,
	is_active: true,
	sort_order: "0"
};
function PlansAdmin() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [saving, setSaving] = (0, import_react.useState)(false);
	async function load() {
		const { data, error } = await supabase.from("hosting_plans").select("*").order("sort_order");
		if (error) toast.error(error.message);
		setRows(data ?? []);
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	function openNew() {
		setEditing(null);
		setForm({
			...emptyForm,
			sort_order: String((rows?.length ?? 0) + 1)
		});
		setOpen(true);
	}
	function openEdit(p) {
		setEditing(p);
		const feats = Array.isArray(p.features) ? p.features : [];
		setForm({
			slug: p.slug,
			name: p.name,
			tagline: p.tagline ?? "",
			price_label: p.price_label ?? "",
			price_monthly: String(p.price_monthly ?? 0),
			currency: p.currency ?? "PKR",
			cadence: p.cadence ?? "/month",
			features: feats.join("\n"),
			highlight: !!p.highlight,
			is_active: !!p.is_active,
			sort_order: String(p.sort_order ?? 0)
		});
		setOpen(true);
	}
	async function save() {
		if (!form.slug.trim() || !form.name.trim()) return toast.error("Slug and name are required");
		setSaving(true);
		try {
			const payload = {
				slug: form.slug.trim().toLowerCase(),
				name: form.name.trim(),
				tagline: form.tagline.trim() || null,
				description: form.tagline.trim() || null,
				price_label: form.price_label.trim() || null,
				price_monthly: Number(form.price_monthly) || 0,
				currency: form.currency.trim().toUpperCase() || "PKR",
				cadence: form.cadence.trim(),
				features: form.features.split("\n").map((s) => s.trim()).filter(Boolean),
				highlight: form.highlight,
				is_active: form.is_active,
				sort_order: Number(form.sort_order) || 0
			};
			if (editing) {
				const { error } = await supabase.from("hosting_plans").update(payload).eq("id", editing.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("hosting_plans").insert(payload);
				if (error) throw error;
			}
			toast.success(editing ? "Plan updated" : "Plan created");
			setOpen(false);
			load();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Save failed");
		} finally {
			setSaving(false);
		}
	}
	async function remove(p) {
		if (!confirm(`Delete plan "${p.name}"? This cannot be undone.`)) return;
		const { error } = await supabase.from("hosting_plans").delete().eq("id", p.id);
		if (error) return toast.error(error.message);
		toast.success("Plan removed");
		load();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0",
					style: { backgroundImage: "var(--gradient-glow)" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-3 w-3" }), " Plans"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
							children: ["Hosting ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "plans"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground max-w-xl",
							children: "Manage the plans shown on the landing page and used when creating invoices."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: openNew,
						className: "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " New plan"]
					})]
				})]
			}),
			rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-56" }, i))
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border bg-card p-12 text-center text-sm text-muted-foreground",
				children: "No plans yet — create your first plan."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
				children: rows.map((p) => {
					const feats = Array.isArray(p.features) ? p.features : [];
					const priceLabel = p.price_label ?? (p.price_monthly > 0 ? `${p.currency} ${Number(p.price_monthly).toLocaleString()}` : "Custom");
					const tagline = p.tagline ?? p.description ?? "";
					const highlight = !!p.highlight;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: `relative border-border bg-card p-5 shadow-card ${highlight ? "ring-1 ring-primary/40" : ""}`,
						children: [
							highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								className: "absolute -top-2 right-4 bg-gradient-brand text-[oklch(0.14_0.03_250)] border-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "mr-1 h-3 w-3" }), " Featured"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-semibold",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] font-mono text-muted-foreground",
									children: ["/", p.slug]
								})] }), !p.is_active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									className: "text-muted-foreground",
									children: "Hidden"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-baseline gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-2xl font-semibold",
									children: priceLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: p.cadence ?? ""
								})]
							}),
							tagline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: tagline
							}),
							feats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-1 text-xs text-muted-foreground",
								children: feats.slice(0, 5).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", f] }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "flex-1",
									onClick: () => openEdit(p),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "mr-1.5 h-3.5 w-3.5" }), " Edit"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									className: "text-destructive hover:text-destructive",
									onClick: () => remove(p),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
								})]
							})
						]
					}, p.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Edit plan" : "New plan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Shown on the landing page and used when issuing invoices." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 max-h-[65vh] overflow-y-auto pr-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Slug" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: form.slug,
										onChange: (e) => setForm({
											...form,
											slug: e.target.value
										}),
										placeholder: "starter"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: form.name,
										onChange: (e) => setForm({
											...form,
											name: e.target.value
										}),
										placeholder: "Starter"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Tagline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.tagline,
									onChange: (e) => setForm({
										...form,
										tagline: e.target.value
									}),
									placeholder: "For a single-site presence."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Price label" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: form.price_label,
											onChange: (e) => setForm({
												...form,
												price_label: e.target.value
											}),
											placeholder: "PKR 4,999"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Amount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											value: form.price_monthly,
											onChange: (e) => setForm({
												...form,
												price_monthly: e.target.value
											}),
											placeholder: "4999"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Currency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: form.currency,
											maxLength: 3,
											onChange: (e) => setForm({
												...form,
												currency: e.target.value.toUpperCase()
											})
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Cadence" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: form.cadence,
										onChange: (e) => setForm({
											...form,
											cadence: e.target.value
										}),
										placeholder: "/month"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Sort order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										value: form.sort_order,
										onChange: (e) => setForm({
											...form,
											sort_order: e.target.value
										})
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Features (one per line)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 5,
									value: form.features,
									onChange: (e) => setForm({
										...form,
										features: e.target.value
									}),
									placeholder: "1 website hosted\nAutomatic SSL\nCustom domain"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between rounded-lg border border-border bg-background/40 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium",
										children: "Featured"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Highlight this plan on the landing page."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: form.highlight,
										onCheckedChange: (v) => setForm({
											...form,
											highlight: v
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between rounded-lg border border-border bg-background/40 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium",
										children: "Active"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Only active plans are visible to clients."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: form.is_active,
										onCheckedChange: (v) => setForm({
											...form,
											is_active: v
										})
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: save,
							disabled: saving,
							className: "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }), saving ? "Saving…" : editing ? "Save changes" : "Create plan"]
						})] })
					]
				})
			})
		]
	});
}
export { PlansAdmin as component };
