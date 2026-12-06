import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Badge } from "./badge-Cgu8Bq2o.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { t as Textarea } from "./textarea-DxbXaXb6.mjs";
import { t as Skeleton } from "./skeleton-CrKfahKY.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, s as DialogTrigger, t as Dialog } from "./dialog-DbcVEkhU.mjs";
import { a as DropdownMenuSeparator, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-Bkazj9l0.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useServerFn } from "./createSsrRpc-tzXmnsAM.mjs";
import { c as setInvoiceStatus, i as deleteInvoice, r as createInvoice, s as resendInvoiceEmail } from "./admin.functions-ChY7Ktjc.mjs";
import { M as Mail, T as Plus, Y as EllipsisVertical, Z as DollarSign, rt as CircleCheck, u as TrendingUp, w as Receipt } from "../_libs/lucide-react.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/invoices-jDjk9SGN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminInvoicesPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [profiles, setProfiles] = (0, import_react.useState)({});
	const [allProfiles, setAllProfiles] = (0, import_react.useState)([]);
	const [plans, setPlans] = (0, import_react.useState)([]);
	const load = async () => {
		const { data, error } = await supabase.from("invoices").select("*").order("created_at", { ascending: false });
		if (error) return toast.error(error.message);
		setRows(data ?? []);
		const ids = Array.from(new Set((data ?? []).map((r) => r.user_id).filter(Boolean)));
		if (ids.length) {
			const { data: ps } = await supabase.from("profiles").select("id,full_name,client_domain").in("id", ids);
			setProfiles(Object.fromEntries((ps ?? []).map((p) => [p.id, p])));
		}
	};
	(0, import_react.useEffect)(() => {
		(async () => {
			await load();
			const [aps, roles, pls] = await Promise.all([
				supabase.from("profiles").select("id,full_name,client_domain").order("created_at", { ascending: false }),
				supabase.from("user_roles").select("user_id,role"),
				supabase.from("hosting_plans").select("id,slug,name,price_monthly,currency").eq("is_active", true).order("sort_order")
			]);
			const clientIds = new Set((roles.data ?? []).filter((r) => r.role === "client").map((r) => r.user_id));
			setAllProfiles((aps.data ?? []).filter((p) => clientIds.has(p.id)));
			setPlans(pls.data ?? []);
		})();
	}, []);
	const stats = (0, import_react.useMemo)(() => {
		if (!rows) return null;
		const paid = rows.filter((r) => r.status === "paid");
		return {
			total: paid.reduce((s, r) => s + Number(r.amount ?? 0), 0),
			pending: rows.filter((r) => r.status === "pending" || r.status === "overdue" || r.status === "submitted").reduce((s, r) => s + Number(r.amount ?? 0), 0),
			count: paid.length
		};
	}, [rows]);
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
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "h-3 w-3" }), " Revenue"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
							children: ["Invoices & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "revenue"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground",
							children: "Issue invoices to clients and confirm payments received via bank / JazzCash / Easypaisa / Wise."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateInvoiceDialog, {
						clients: allProfiles,
						plans,
						onCreated: load
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						icon: DollarSign,
						label: "Total revenue",
						value: stats ? `PKR ${stats.total.toLocaleString()}` : "—",
						tone: "primary"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						icon: CircleCheck,
						label: "Paid invoices",
						value: stats ? String(stats.count) : "—",
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
						icon: TrendingUp,
						label: "Outstanding",
						value: stats ? `PKR ${stats.pending.toLocaleString()}` : "—",
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border bg-card shadow-card overflow-hidden",
				children: rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 space-y-2",
					children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14" }, i))
				}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-12 text-center text-sm text-muted-foreground",
					children: "No invoices yet. Click \"New invoice\" to bill a client."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-background/40 text-xs uppercase tracking-wider text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Invoice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Client"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Amount"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Submitted ref"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-3 w-10" })
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: rows.map((r) => {
								const p = profiles[r.user_id];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-background/40 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 font-mono text-xs",
											children: r.invoice_number ?? r.id.slice(0, 8)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm",
												children: p?.full_name ?? "—"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-mono text-muted-foreground",
												children: p?.client_domain ?? ""
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "p-3 font-mono",
											children: [
												r.currency,
												" ",
												Number(r.amount ?? 0).toFixed(2)
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												className: r.status === "paid" ? "bg-success/15 text-success border-success/30" : r.status === "submitted" ? "bg-primary/15 text-primary border-primary/30" : r.status === "pending" ? "bg-warning/15 text-warning border-warning/30" : r.status === "overdue" ? "bg-destructive/15 text-destructive border-destructive/30" : "border-border text-muted-foreground",
												children: r.status
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 text-xs",
											children: r.payment_reference ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono",
												children: r.payment_reference
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-muted-foreground",
												children: r.payment_method
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "—"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 text-xs text-muted-foreground",
											children: new Date(r.created_at).toLocaleDateString()
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceActions, {
												invoice: r,
												onChanged: load
											})
										})
									]
								}, r.id);
							})
						})]
					})
				})
			})
		]
	});
}
function StatTile({ icon: Icon, label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "border-border bg-card p-5 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-4 w-4 ${tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : "text-primary"}` })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 font-display text-2xl font-semibold",
			children: value
		})]
	});
}
function InvoiceActions({ invoice, onChanged }) {
	const setStatus = useServerFn(setInvoiceStatus);
	const resendEmail = useServerFn(resendInvoiceEmail);
	const del = useServerFn(deleteInvoice);
	async function change(status) {
		try {
			const sent = (await setStatus({ data: {
				invoice_id: invoice.id,
				status
			} })).emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
			toast.success(sent ? `Marked ${status} — email sent to ${sent} recipient${sent > 1 ? "s" : ""}` : `Marked ${status}`);
			onChanged();
		} catch (e) {
			toast.error(e.message);
		}
	}
	async function remove() {
		if (!confirm("Delete this invoice?")) return;
		try {
			await del({ data: { invoice_id: invoice.id } });
			toast.success("Deleted");
			onChanged();
		} catch (e) {
			toast.error(e.message);
		}
	}
	async function resend() {
		try {
			const res = await resendEmail({ data: { invoice_id: invoice.id } });
			const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
			const ids = res.emailReceipts?.map((r) => r.id).filter(Boolean).join(", ");
			toast.success(sent ? `Invoice email sent to ${sent} recipient${sent > 1 ? "s" : ""}${ids ? ` (${ids})` : ""}` : "Invoice email sent");
		} catch (e) {
			toast.error(e.message);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "icon",
			variant: "ghost",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "h-4 w-4" })
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		className: "w-52",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
				onClick: resend,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mr-2 h-4 w-4" }), " Resend email"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
				onClick: () => change("paid"),
				children: "Mark as paid"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
				onClick: () => change("pending"),
				children: "Mark as pending"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
				onClick: () => change("failed"),
				children: "Mark as failed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
				onClick: () => change("cancelled"),
				children: "Cancel invoice"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
				onClick: remove,
				className: "text-destructive focus:text-destructive",
				children: "Delete"
			})
		]
	})] });
}
function CreateInvoiceDialog({ clients, plans, onCreated }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [userId, setUserId] = (0, import_react.useState)("");
	const [planSlug, setPlanSlug] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [currency, setCurrency] = (0, import_react.useState)("PKR");
	const [description, setDescription] = (0, import_react.useState)("");
	const [dueDate, setDueDate] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const create = useServerFn(createInvoice);
	(0, import_react.useEffect)(() => {
		if (planSlug) {
			const p = plans.find((x) => x.slug === planSlug);
			if (p) {
				setAmount(String(p.price_monthly));
				setCurrency(p.currency ?? "PKR");
				setDescription(`${p.name} plan — monthly subscription`);
			}
		}
	}, [planSlug, plans]);
	async function submit() {
		if (!userId) return toast.error("Select a client");
		if (!amount || Number(amount) <= 0) return toast.error("Enter a valid amount");
		setSaving(true);
		try {
			const res = await create({ data: {
				user_id: userId,
				amount: Number(amount),
				currency,
				description: description || void 0,
				due_date: dueDate || null
			} });
			const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
			const ids = res.emailReceipts?.map((r) => r.id).filter(Boolean).join(", ");
			toast.success(sent ? `Invoice created — email sent to ${sent} recipient${sent > 1 ? "s" : ""}${ids ? ` (${ids})` : ""}` : "Invoice created");
			setOpen(false);
			setUserId("");
			setPlanSlug("");
			setAmount("");
			setDescription("");
			setDueDate("");
			onCreated();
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
				className: "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " New invoice"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Create invoice" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Bill a client for a monthly plan or one-off service." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Client" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm",
						value: userId,
						onChange: (e) => setUserId(e.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Select client…"
						}), clients.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: c.id,
							children: [
								c.full_name ?? c.id,
								" — ",
								c.client_domain ?? "no domain"
							]
						}, c.id))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Plan (auto-fills amount)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "w-full mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm",
						value: planSlug,
						onChange: (e) => setPlanSlug(e.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Custom (no plan)"
						}), plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: p.slug,
							children: [
								p.name,
								" — ",
								p.currency ?? "PKR",
								" ",
								Number(p.price_monthly).toLocaleString(),
								Number(p.price_monthly) > 0 ? "/mo" : ""
							]
						}, p.id))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Amount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								step: "0.01",
								value: amount,
								onChange: (e) => setAmount(e.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Currency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: currency,
							onChange: (e) => setCurrency(e.target.value.toUpperCase()),
							maxLength: 3
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: description,
						onChange: (e) => setDescription(e.target.value),
						rows: 2
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Due date (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: dueDate,
						onChange: (e) => setDueDate(e.target.value)
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: submit,
				disabled: saving,
				className: "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold",
				children: saving ? "Creating…" : "Create invoice"
			})] })
		] })]
	});
}
export { AdminInvoicesPage as component };
