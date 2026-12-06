import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-CLbLlIUh.mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Badge } from "./badge-BggVItPg.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, s as DialogTrigger, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { a as AlertDialogFooter, i as AlertDialogDescription, n as AlertDialogCancel, o as AlertDialogHeader, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog } from "./alert-dialog-B184w1MK.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { B as KeyRound, T as Plus, d as Trash2, p as Sparkles, tt as Copy } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as createServerFn } from "./server-B__M5a3d.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-BZXIhKRB.mjs";
import { a as stringType, i as objectType, n as enumType, r as numberType } from "../_libs/zod.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/access-codes-9SiaBkgW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var listAccessCodes = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("5e101b231c2f2e409a730946f40b97458a56762878a63378553a7aed228cfe4a"));
var createAccessCode = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({
	role: enumType(["admin", "client"]),
	notes: stringType().max(200).optional(),
	expires_in_hours: numberType().int().positive().max(2160).optional()
}).parse(d)).handler(createSsrRpc("a3b63412f80419d5fddc5b56a5e3f423338f9b70145082107205b70b6b23c611"));
var deleteAccessCode = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((d) => objectType({ id: stringType().uuid() }).parse(d)).handler(createSsrRpc("c43783140d595e294286b8fb8fbfb930460d7f5b3244d6e80d9bed85f9446766"));
function AccessCodesPage() {
	const list = useServerFn(listAccessCodes);
	const del = useServerFn(deleteAccessCode);
	const [rows, setRows] = (0, import_react.useState)(null);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const load = (0, import_react.useCallback)(async () => {
		try {
			const res = await list();
			setRows(res.codes);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to load codes");
		}
	}, [list]);
	(0, import_react.useEffect)(() => {
		load();
	}, [load]);
	async function confirmRemove() {
		if (!deleteTarget) return;
		try {
			await del({ data: { id: deleteTarget.id } });
			toast.success("Access code deleted");
			setDeleteTarget(null);
			load();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to delete code");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "One-time codes",
				icon: KeyRound,
				title: "Access",
				accent: "codes",
				description: "Generate unique single-use activation codes for new admins or clients to set their email and password.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewCodeDialog, { onDone: load })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden border-border bg-card shadow-card",
				children: rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 p-4",
					children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14" }, i))
				}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-12 text-center text-sm text-muted-foreground",
					children: "No access codes yet. Generate one to invite a new admin or client."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-background/45 text-xs uppercase tracking-wider text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Code"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Role"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Expires"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-left",
									children: "Notes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-right",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: rows.map((r) => {
								const used = !!r.used_at;
								const expired = !!r.expires_at && new Date(r.expires_at).getTime() < Date.now();
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-background/40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono text-sm font-semibold",
													children: r.code
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "icon",
													variant: "ghost",
													className: "h-8 w-8",
													"aria-label": `Copy access code ${r.code}`,
													onClick: () => {
														navigator.clipboard.writeText(r.code);
														toast.success("Code copied");
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													})
												})]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3",
											children: r.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												className: "border-primary/30 bg-primary/15 text-primary",
												children: "Admin"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												children: "Client"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3",
											children: used ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												className: "text-muted-foreground",
												children: "Used"
											}) : expired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												className: "border-destructive/40 text-destructive",
												children: "Expired"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												className: "border-success/30 bg-success/15 text-success",
												children: "Active"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 text-xs text-muted-foreground tabular-nums",
											children: r.expires_at ? new Date(r.expires_at).toLocaleString() : "Never"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 text-xs text-muted-foreground",
											children: r.notes ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-3 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": `Delete access code ${r.code}`,
												onClick: () => setDeleteTarget(r),
												className: "text-destructive hover:text-destructive",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
													className: "h-4 w-4",
													"aria-hidden": "true"
												})
											})
										})
									]
								}, r.id);
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleteTarget,
				onOpenChange: (open) => {
					if (!open) setDeleteTarget(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete access code ",
					deleteTarget?.code,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This code will stop working immediately and cannot be recovered." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "destructive",
					onClick: confirmRemove,
					children: "Delete code"
				})] })] })
			})
		]
	});
}
function NewCodeDialog({ onDone }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [role, setRole] = (0, import_react.useState)("client");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [expiresHours, setExpiresHours] = (0, import_react.useState)("168");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [created, setCreated] = (0, import_react.useState)(null);
	const create = useServerFn(createAccessCode);
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		try {
			const res = await create({ data: {
				role,
				notes: notes || void 0,
				expires_in_hours: expiresHours ? Number(expiresHours) : void 0
			} });
			setCreated(res.code);
			onDone();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed");
		} finally {
			setBusy(false);
		}
	}
	function reset() {
		setRole("client");
		setNotes("");
		setExpiresHours("168");
		setCreated(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (o) => {
			setOpen(o);
			if (!o) reset();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), " Generate code"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Generate access code" }) }), created ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
								children: "Code ready"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Share this with the person you are inviting. They enter it on Activate Account along with their email and password."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 rounded-xl border border-border bg-background/40 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "flex-1 font-mono text-lg font-semibold tracking-wider",
							children: created
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							"aria-label": "Copy generated access code",
							onClick: () => {
								navigator.clipboard.writeText(created);
								toast.success("Copied");
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: reset,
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
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "ac-role",
						className: "text-xs font-medium",
						children: "Role granted"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: role,
						onValueChange: (v) => setRole(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "ac-role",
							className: "mt-1.5 h-11 bg-background/60",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "client",
							children: "Client"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "admin",
							children: "Admin"
						})] })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "ac-exp",
							className: "text-xs font-medium",
							children: "Expires in (hours)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "ac-exp",
							type: "number",
							min: 1,
							max: 2160,
							className: "mt-1.5 h-11 bg-background/60 tabular-nums",
							value: expiresHours,
							onChange: (e) => setExpiresHours(e.target.value),
							placeholder: "168 = 7 days"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: "Leave blank for no expiry."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "ac-notes",
						className: "text-xs font-medium",
						children: "Notes (optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "ac-notes",
						className: "mt-1.5 h-11 bg-background/60",
						value: notes,
						onChange: (e) => setNotes(e.target.value),
						placeholder: "For Ali @ acme.com"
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
							disabled: busy,
							className: "bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
							children: busy ? "Generating…" : "Generate"
						})]
					})
				]
			})]
		})]
	});
}
export { AccessCodesPage as component };
