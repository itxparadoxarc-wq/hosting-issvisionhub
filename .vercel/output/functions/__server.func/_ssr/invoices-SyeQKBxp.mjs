import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as StatCard } from "./StatCard-B6zGrscR.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Badge } from "./badge-BggVItPg.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Textarea } from "./textarea-BBWc-t5D.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, s as DialogTrigger, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { a as AlertDialogFooter, i as AlertDialogDescription, n as AlertDialogCancel, o as AlertDialogHeader, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog } from "./alert-dialog-B184w1MK.mjs";
import { a as DropdownMenuSeparator, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-DgvKsvvU.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useServerFn } from "./createSsrRpc-D_1sPPSf.mjs";
import { c as reissueInvoiceEmail, i as deleteInvoice, l as setInvoiceStatus, r as createInvoice } from "./admin.functions-DP4Qa0NS.mjs";
import { $ as DollarSign, M as Mail, T as Plus, Z as EllipsisVertical, at as CircleCheck, u as TrendingUp, w as Receipt } from "../_libs/lucide-react.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/invoices-SyeQKBxp.js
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Revenue",
				icon: Receipt,
				title: "Invoices &",
				accent: "revenue",
				description: "Issue invoices to clients and confirm payments received via NayaPay, Bank, JazzCash, or Wise.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateInvoiceDialog, {
					clients: allProfiles,
					plans,
					onCreated: load
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: DollarSign,
						label: "Total revenue",
						value: stats ? `PKR ${stats.total.toLocaleString()}` : "—",
						accent: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: CircleCheck,
						label: "Paid invoices",
						value: stats ? String(stats.count) : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: TrendingUp,
						label: "Outstanding",
						value: stats ? `PKR ${stats.pending.toLocaleString()}` : "—"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden border-border bg-card shadow-card",
				children: rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 p-4",
					children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14" }, i))
				}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-12 text-center text-sm text-muted-foreground",
					children: "No invoices yet. Click \"New invoice\" to bill a client."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-background/45 text-xs uppercase tracking-wider text-muted-foreground",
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "w-12 p-3 text-right",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: rows.map((r) => {
								const p = profiles[r.user_id];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "transition-colors hover:bg-background/40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 font-mono text-xs",
											children: r.invoice_number ?? r.id.slice(0, 8)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-medium",
												children: p?.full_name ?? "—"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono text-xs text-muted-foreground",
												children: p?.client_domain ?? ""
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "p-3 font-mono tabular-nums",
											children: [
												r.currency,
												" ",
												Number(r.amount ?? 0).toFixed(2)
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												className: r.status === "paid" ? "border-success/30 bg-success/15 text-success" : r.status === "submitted" ? "border-primary/30 bg-primary/15 text-primary" : r.status === "pending" ? "border-warning/30 bg-warning/15 text-warning" : r.status === "overdue" ? "border-destructive/30 bg-destructive/15 text-destructive" : "border-border text-muted-foreground",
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
											className: "p-3 text-xs text-muted-foreground tabular-nums",
											children: new Date(r.created_at).toLocaleDateString()
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 text-right",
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
function InvoiceActions({ invoice, onChanged }) {
	const setStatus = useServerFn(setInvoiceStatus);
	const reissueEmail = useServerFn(reissueInvoiceEmail);
	const del = useServerFn(deleteInvoice);
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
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
	async function confirmRemove() {
		try {
			await del({ data: { invoice_id: invoice.id } });
			toast.success("Invoice deleted");
			setDeleteOpen(false);
			onChanged();
		} catch (e) {
			toast.error(e.message);
		}
	}
	async function sendInvoiceCopy() {
		try {
			const res = await reissueEmail({ data: { invoice_id: invoice.id } });
			const sent = res.emailReceipts?.reduce((sum, r) => sum + r.recipients.length, 0) ?? 0;
			const ids = res.emailReceipts?.map((r) => r.id).filter(Boolean).join(", ");
			toast.success(sent ? `Invoice email sent to ${sent} recipient${sent > 1 ? "s" : ""}${ids ? ` (${ids})` : ""}` : "Invoice email sent");
		} catch (e) {
			toast.error(e.message);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "icon",
			variant: "ghost",
			"aria-label": `Actions for invoice ${invoice.invoice_number}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, {
				className: "h-4 w-4",
				"aria-hidden": "true"
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		className: "w-52",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
				onClick: sendInvoiceCopy,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
					className: "mr-2 h-4 w-4",
					"aria-hidden": "true"
				}), " Send invoice email"]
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
				onClick: () => setDeleteOpen(true),
				className: "text-destructive focus:text-destructive",
				children: "Delete invoice"
			})
		]
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open: deleteOpen,
		onOpenChange: setDeleteOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
			"Delete invoice ",
			invoice.invoice_number,
			"?"
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This permanently removes the invoice record." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "destructive",
			onClick: confirmRemove,
			children: "Delete invoice"
		})] })] })
	})] });
}
function CreateInvoiceDialog({ clients, plans, onCreated }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [userId, setUserId] = (0, import_react.useState)("");
	const [planSlug, setPlanSlug] = (0, import_react.useState)("custom");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [currency, setCurrency] = (0, import_react.useState)("PKR");
	const [description, setDescription] = (0, import_react.useState)("");
	const [dueDate, setDueDate] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const create = useServerFn(createInvoice);
	(0, import_react.useEffect)(() => {
		if (planSlug && planSlug !== "custom") {
			const p = plans.find((x) => x.slug === planSlug);
			if (p) {
				setAmount(String(p.price_monthly));
				setCurrency(p.currency ?? "PKR");
				setDescription(`${p.name} plan — monthly subscription`);
			}
		}
	}, [planSlug, plans]);
	async function submit(e) {
		e.preventDefault();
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
			setPlanSlug("custom");
			setAmount("");
			setDescription("");
			setDueDate("");
			onCreated();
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
				className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), " New invoice"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Create invoice" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Bill a client for a monthly plan or one-off service." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "inv-client",
					className: "text-xs font-medium",
					children: "Client"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: userId,
					onValueChange: setUserId,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "inv-client",
						className: "mt-1.5 h-10 bg-background/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select client…" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: clients.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
						value: c.id,
						children: [
							c.full_name ?? c.id,
							" — ",
							c.client_domain ?? "no domain"
						]
					}, c.id)) })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "inv-plan",
					className: "text-xs font-medium",
					children: "Plan (auto-fills amount)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: planSlug,
					onValueChange: setPlanSlug,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "inv-plan",
						className: "mt-1.5 h-10 bg-background/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "custom",
						children: "Custom (no plan)"
					}), plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
						value: p.slug,
						children: [
							p.name,
							" — ",
							p.currency ?? "PKR",
							" ",
							Number(p.price_monthly).toLocaleString(),
							Number(p.price_monthly) > 0 ? "/mo" : ""
						]
					}, p.id))] })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-amount",
							className: "text-xs font-medium",
							children: "Amount"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inv-amount",
							type: "number",
							step: "0.01",
							className: "mt-1.5 h-10 bg-background/60 tabular-nums",
							value: amount,
							onChange: (e) => setAmount(e.target.value)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "inv-curr",
						className: "text-xs font-medium",
						children: "Currency"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "inv-curr",
						className: "mt-1.5 h-10 bg-background/60 font-mono",
						value: currency,
						onChange: (e) => setCurrency(e.target.value.toUpperCase()),
						maxLength: 3
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "inv-desc",
					className: "text-xs font-medium",
					children: "Description"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "inv-desc",
					className: "mt-1.5 bg-background/60",
					value: description,
					onChange: (e) => setDescription(e.target.value),
					rows: 2
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "inv-due",
					className: "text-xs font-medium",
					children: "Due date (optional)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "inv-due",
					type: "date",
					className: "mt-1.5 h-10 bg-background/60",
					value: dueDate,
					onChange: (e) => setDueDate(e.target.value)
				})] }),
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
						children: saving ? "Creating…" : "Create invoice"
					})]
				})
			]
		})] })]
	});
}
export { AdminInvoicesPage as component };
