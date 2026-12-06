import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useServerFn } from "./createSsrRpc-CpdDZj6v.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Badge } from "./badge-BggVItPg.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-B_4huDVz.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, s as DialogTrigger, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { a as AlertDialogFooter, i as AlertDialogDescription, n as AlertDialogCancel, o as AlertDialogHeader, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog } from "./alert-dialog-B184w1MK.mjs";
import { a as DropdownMenuSeparator, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-DgvKsvvU.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as Package, L as Link2, M as Mail, X as Ellipsis, a as Users, g as ShieldCheck, h as ShieldOff, p as Sparkles, s as UserPlus, tt as Copy, x as Search } from "../_libs/lucide-react.mjs";
import { a as WhatsAppIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { i as waLink, n as mailtoLink } from "./contact-CJR20nwm.mjs";
import { d as setUserRole, n as createClientAccount, o as deleteUserAccount, p as updateClientBilling, s as listAllUsers, t as createAdminAccount, u as setUserActive } from "./admin.functions-BK63k09k.mjs";
import { t as HOSTING_PLANS } from "./plans-BakBjmaU.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/users-CrGfoRbu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminUsersPage() {
	const listFn = useServerFn(listAllUsers);
	const [rows, setRows] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [roleFilter, setRoleFilter] = (0, import_react.useState)("clients");
	const load = (0, import_react.useCallback)(async () => {
		try {
			const res = await listFn();
			setRows(res.users);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to load users");
		}
	}, [listFn]);
	(0, import_react.useEffect)(() => {
		load();
	}, [load]);
	const filtered = rows?.filter((r) => {
		if (roleFilter === "clients" && r.role !== "client") return false;
		if (roleFilter === "admins" && r.role !== "admin") return false;
		const q = search.toLowerCase();
		return !q || (r.email ?? "").toLowerCase().includes(q) || (r.full_name ?? "").toLowerCase().includes(q) || (r.client_domain ?? "").toLowerCase().includes(q);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Users",
				icon: Users,
				title: "Account",
				accent: "management",
				description: "Prepare client and admin activation codes, manage roles, and link hosted websites.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateAccountDialog, { onDone: load })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex flex-col gap-3 border-border bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: roleFilter,
					onValueChange: (v) => setRoleFilter(v),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "clients",
							children: "Clients"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "admins",
							children: "Admins"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "all",
							children: "All"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 items-center gap-2 rounded-lg border border-border bg-background/50 px-3 sm:max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						className: "h-4 w-4 shrink-0 text-muted-foreground",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						"aria-label": "Search users by email, name, or domain",
						placeholder: "Search by email, name or domain…",
						value: search,
						onChange: (e) => setSearch(e.target.value),
						className: "h-9 border-none bg-transparent px-0 focus-visible:ring-0"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden border-border bg-card shadow-card",
				children: rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 p-4",
					children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14" }, i))
				}) : filtered && filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-12 text-center text-sm text-muted-foreground",
					children: "No users match your search."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-background/45 text-xs uppercase tracking-wider text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "User"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Role"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Domain"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Last sign-in"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-right",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRow, {
								row: r,
								onChange: load
							}, r.id))
						})]
					})
				})
			})
		]
	});
}
function UserRow({ row, onChange }) {
	const setActive = useServerFn(setUserActive);
	const setRole = useServerFn(setUserRole);
	const del = useServerFn(deleteUserAccount);
	const update = useServerFn(updateClientBilling);
	const [planOpen, setPlanOpen] = (0, import_react.useState)(false);
	const [domainOpen, setDomainOpen] = (0, import_react.useState)(false);
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
	async function toggleActive() {
		try {
			await setActive({ data: {
				user_id: row.id,
				is_active: !row.is_active
			} });
			toast.success(row.is_active ? "Account disabled" : "Account enabled");
			onChange();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed");
		}
	}
	async function toggleRole() {
		const next = row.role === "admin" ? "client" : "admin";
		try {
			await setRole({ data: {
				user_id: row.id,
				role: next
			} });
			toast.success(`Role set to ${next}`);
			onChange();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed");
		}
	}
	async function confirmDelete() {
		try {
			await del({ data: { user_id: row.id } });
			toast.success("User removed from portal");
			setDeleteOpen(false);
			onChange();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
		className: "hover:bg-background/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-medium text-foreground",
					children: row.full_name || "—"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted-foreground",
					children: row.email
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "p-3",
				children: row.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					className: "border-primary/30 bg-primary/15 text-primary",
					children: "Admin"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					className: "text-muted-foreground",
					children: "Client"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "p-3 font-mono text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: row.client_domain ?? "—" }), row.role !== "admin" && row.plan_label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
							className: "h-3 w-3",
							"aria-hidden": "true"
						}),
						" ",
						row.plan_label
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "p-3",
				children: row.is_active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					className: "border-success/30 bg-success/15 text-success",
					children: "Active"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					className: "border-destructive/40 text-destructive",
					children: "Disabled"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "p-3 text-xs text-muted-foreground tabular-nums",
				children: row.last_sign_in_at ? new Date(row.last_sign_in_at).toLocaleString() : "Never"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "p-3 text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-end gap-1",
					children: [
						row.whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: waLink(row.whatsapp, `Hi ${row.full_name ?? ""}, from ISS VisionHub`) ?? "#",
							target: "_blank",
							rel: "noopener noreferrer",
							"aria-label": `Message ${row.full_name || row.email} on WhatsApp`,
							title: "Message on WhatsApp",
							className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-400 hover:bg-emerald-500/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
								className: "h-4 w-4 text-[#25D366]",
								"aria-hidden": "true"
							})
						}),
						row.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: mailtoLink("ISS VisionHub — Hosting update"),
							"aria-label": `Email ${row.full_name || row.email}`,
							title: "Email",
							className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-background/60 hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": `Actions for ${row.full_name || row.email}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							children: [
								row.role !== "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onClick: () => setDomainOpen(true),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, {
												className: "mr-2 h-4 w-4",
												"aria-hidden": "true"
											}),
											" ",
											row.client_domain ? "Change site domain" : "Set site domain"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onClick: () => setPlanOpen(true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
											className: "mr-2 h-4 w-4",
											"aria-hidden": "true"
										}), " Change plan"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: toggleRole,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
											className: "mr-2 h-4 w-4",
											"aria-hidden": "true"
										}),
										" Make",
										" ",
										row.role === "admin" ? "client" : "admin"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: toggleActive,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, {
											className: "mr-2 h-4 w-4",
											"aria-hidden": "true"
										}),
										" ",
										row.is_active ? "Disable" : "Enable"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => setDeleteOpen(true),
									className: "text-destructive focus:text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, {
										className: "mr-2 h-4 w-4",
										"aria-hidden": "true"
									}), " Remove access"]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangePlanDialog, {
							open: planOpen,
							onOpenChange: setPlanOpen,
							row,
							onSaved: onChange,
							update
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangeDomainDialog, {
							open: domainOpen,
							onOpenChange: setDomainOpen,
							row,
							onSaved: onChange,
							update
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
							open: deleteOpen,
							onOpenChange: setDeleteOpen,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
								"Remove portal access for ",
								row.email,
								"?"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "They will no longer be able to sign in or view their dashboard." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								onClick: confirmDelete,
								children: "Remove access"
							})] })] })
						})
					]
				})
			})
		]
	});
}
function CreateAccountDialog({ onDone }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("client");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [domain, setDomain] = (0, import_react.useState)("");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [company, setCompany] = (0, import_react.useState)("");
	const [clientEmail, setClientEmail] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [planLabel, setPlanLabel] = (0, import_react.useState)("");
	const [monthlyAmount, setMonthlyAmount] = (0, import_react.useState)("");
	const [currency, setCurrency] = (0, import_react.useState)("PKR");
	const [billingStart, setBillingStart] = (0, import_react.useState)("");
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [createdInfo, setCreatedInfo] = (0, import_react.useState)(null);
	const createClient = useServerFn(createClientAccount);
	const createAdmin = useServerFn(createAdminAccount);
	function applyPlanId(id) {
		const p = HOSTING_PLANS.find((x) => x.slug === id);
		if (!p) return;
		setPlanLabel(p.name);
		if (p.priceMonthly > 0) setMonthlyAmount(String(p.priceMonthly));
		setCurrency(p.currency);
	}
	function resetForm() {
		setDomain("");
		setFullName("");
		setCompany("");
		setClientEmail("");
		setEmail("");
		setCreatedInfo(null);
		setPlanLabel("");
		setMonthlyAmount("");
		setCurrency("PKR");
		setBillingStart("");
		setWhatsapp("");
		setPhone("");
	}
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		try {
			if (tab === "client") {
				if (!domain || !fullName || !clientEmail) {
					toast.error("Domain, contact name, and client email are required");
					return;
				}
				const amountCents = monthlyAmount ? Math.round(parseFloat(monthlyAmount) * 100) : void 0;
				const res = await createClient({ data: {
					domain,
					email: clientEmail,
					full_name: fullName,
					company: company || void 0,
					phone: phone || void 0,
					whatsapp: whatsapp || void 0,
					plan_label: planLabel || void 0,
					monthly_amount_cents: amountCents,
					currency: currency || "PKR",
					billing_start_date: billingStart || null
				} });
				setCreatedInfo({
					email: res.email,
					code: res.code
				});
				toast.success("Client activation code created");
			} else {
				if (!email || !fullName) {
					toast.error("Email and full name are required");
					return;
				}
				const res = await createAdmin({ data: {
					email,
					full_name: fullName
				} });
				setCreatedInfo({
					email,
					code: res.code
				});
				toast.success("Admin activation code created");
			}
			onDone();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (o) => {
			setOpen(o);
			if (!o) resetForm();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), " New account"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Create a new account" }) }), createdInfo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-success/40 bg-success/5 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-success",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold",
								children: "Account ready"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Share these activation details. The owner sets their own password on Activate Account."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CredLine, {
						label: "Login email",
						value: createdInfo.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CredLine, {
						label: "One-time access code",
						value: createdInfo.code,
						mono: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: resetForm,
							children: "Create another"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => setOpen(false),
							className: "bg-gradient-brand text-primary-foreground",
							children: "Done"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: tab,
					onValueChange: (v) => setTab(v),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "grid grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "client",
								children: "Client"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "admin",
								children: "Admin"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "client",
							className: "mt-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
									id: "ca-domain",
									label: "Client website domain",
									placeholder: "acme.com",
									value: domain,
									onChange: setDomain
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
										id: "ca-name",
										label: "Contact name",
										placeholder: "Ali Khan",
										value: fullName,
										onChange: setFullName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
										id: "ca-email",
										label: "Client email",
										placeholder: "owner@acme.com",
										value: clientEmail,
										onChange: setClientEmail,
										type: "email"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
									id: "ca-company",
									label: "Website / brand name (optional)",
									placeholder: "Acme Inc.",
									value: company,
									onChange: setCompany
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
										id: "ca-wa",
										label: "WhatsApp (with country code)",
										placeholder: "+92 300 1234567",
										value: whatsapp,
										onChange: setWhatsapp
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
										id: "ca-phone",
										label: "Phone (optional)",
										placeholder: "+92 …",
										value: phone,
										onChange: setPhone
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "ca-plan",
									className: "text-xs font-medium",
									children: "Hosting plan"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: HOSTING_PLANS.find((p) => p.name === planLabel)?.slug ?? "",
									onValueChange: applyPlanId,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "ca-plan",
										className: "mt-1 h-10 bg-background/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a plan…" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: HOSTING_PLANS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: p.slug,
										children: [
											p.name,
											" — ",
											p.priceLabel,
											p.cadence
										]
									}, p.slug)) })]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
										id: "ca-amount",
										label: "Monthly amount (PKR)",
										placeholder: "4999",
										type: "number",
										value: monthlyAmount,
										onChange: setMonthlyAmount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
										id: "ca-currency",
										label: "Currency",
										placeholder: "PKR",
										value: currency,
										onChange: setCurrency
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
									id: "ca-start",
									label: "Billing start date (optional)",
									type: "date",
									value: billingStart,
									onChange: setBillingStart
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"The client receives activation and invoice emails at",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: clientEmail || "their email address"
										}),
										"."
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "admin",
							className: "mt-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
								id: "ca-admin-email",
								label: "Admin email",
								placeholder: "admin@issvisionhub.online",
								value: email,
								onChange: setEmail,
								type: "email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fld, {
								id: "ca-admin-name",
								label: "Full name",
								placeholder: "Portal Administrator",
								value: fullName,
								onChange: setFullName
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => setOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy,
						className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
						children: busy ? "Creating…" : "Create activation code"
					})]
				})]
			})]
		})]
	});
}
function Fld({ id, label, value, onChange, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
		htmlFor: id,
		className: "text-xs font-medium",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		id,
		className: "mt-1 h-10 bg-background/60",
		value,
		onChange: (e) => onChange(e.target.value),
		...rest
	})] });
}
function CredLine({ label, value, mono }) {
	async function copy() {
		await navigator.clipboard.writeText(value);
		toast.success(`${label} copied`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-background/50 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: mono ? "break-all font-mono text-sm" : "break-all text-sm",
				children: value
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				"aria-label": `Copy ${label}`,
				onClick: copy,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})
			})]
		})]
	});
}
function ChangePlanDialog({ open, onOpenChange, row, onSaved, update }) {
	const current = HOSTING_PLANS.find((p) => p.name === row.plan_label)?.slug ?? "";
	const [planId, setPlanId] = (0, import_react.useState)(current);
	const [amount, setAmount] = (0, import_react.useState)(row.monthly_amount_cents != null ? String(row.monthly_amount_cents / 100) : "");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) {
			setPlanId(current);
			setAmount(row.monthly_amount_cents != null ? String(row.monthly_amount_cents / 100) : "");
		}
	}, [open]);
	function pickPlan(id) {
		setPlanId(id);
		const p = HOSTING_PLANS.find((x) => x.slug === id);
		if (p && p.priceMonthly > 0) setAmount(String(p.priceMonthly));
	}
	async function save(e) {
		e.preventDefault();
		const p = HOSTING_PLANS.find((x) => x.slug === planId);
		if (!p) return toast.error("Choose a plan");
		setBusy(true);
		try {
			const cents = amount ? Math.round(parseFloat(amount) * 100) : Math.round(p.priceMonthly * 100);
			await update({ data: {
				user_id: row.id,
				plan_label: p.name,
				monthly_amount_cents: cents,
				currency: p.currency,
				billing_status: "active"
			} });
			toast.success(`Plan updated to ${p.name}`);
			onSaved();
			onOpenChange(false);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Change plan" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: `cp-plan-${row.id}`,
						className: "text-xs font-medium",
						children: "Plan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: planId,
						onValueChange: pickPlan,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: `cp-plan-${row.id}`,
							className: "mt-1.5 h-10 bg-background/60",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose plan…" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: HOSTING_PLANS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: p.slug,
							children: [
								p.name,
								" — ",
								p.priceLabel,
								p.cadence
							]
						}, p.slug)) })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: `cp-amount-${row.id}`,
							className: "text-xs font-medium",
							children: "Monthly amount (PKR)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: `cp-amount-${row.id}`,
							type: "number",
							className: "mt-1.5 h-10 bg-background/60 tabular-nums",
							value: amount,
							onChange: (e) => setAmount(e.target.value),
							placeholder: "4999"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: "Auto-filled from plan. Override for custom pricing."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => onOpenChange(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							className: "bg-gradient-brand font-semibold text-primary-foreground",
							children: busy ? "Saving…" : "Save plan"
						})]
					})
				]
			})]
		})
	});
}
function ChangeDomainDialog({ open, onOpenChange, row, onSaved, update }) {
	const [domain, setDomain] = (0, import_react.useState)(row.client_domain ?? "");
	const [siteName, setSiteName] = (0, import_react.useState)(row.company ?? "");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) {
			setDomain(row.client_domain ?? "");
			setSiteName(row.company ?? "");
		}
	}, [
		open,
		row.client_domain,
		row.company
	]);
	async function save(e) {
		e.preventDefault();
		setBusy(true);
		try {
			await update({ data: {
				user_id: row.id,
				client_domain: domain.trim() || null,
				company: siteName.trim() || null
			} });
			toast.success("Client website updated");
			onSaved();
			onOpenChange(false);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Client website" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: `cd-site-${row.id}`,
							className: "text-xs font-medium",
							children: "Website / brand name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: `cd-site-${row.id}`,
							className: "mt-1.5 h-10 bg-background/60",
							value: siteName,
							onChange: (e) => setSiteName(e.target.value),
							placeholder: "Acme Store"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: "Shown as the site title on the client's dashboard."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: `cd-dom-${row.id}`,
							className: "text-xs font-medium",
							children: "Live website domain"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: `cd-dom-${row.id}`,
							className: "mt-1.5 h-10 bg-background/60 font-mono",
							value: domain,
							onChange: (e) => setDomain(e.target.value),
							placeholder: "acme.com"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: "Client sees this domain as their live site. Leave blank to clear."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => onOpenChange(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							className: "bg-gradient-brand font-semibold text-primary-foreground",
							children: busy ? "Saving…" : "Save"
						})]
					})
				]
			})]
		})
	});
}
export { AdminUsersPage as component };
