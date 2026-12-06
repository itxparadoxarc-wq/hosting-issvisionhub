import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as PageHero } from "./PageHero-Cb0yXr_S.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Badge } from "./badge-BggVItPg.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Skeleton } from "./skeleton-B2_gFjVr.mjs";
import { a as AlertDialogFooter, i as AlertDialogDescription, n as AlertDialogCancel, o as AlertDialogHeader, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog } from "./alert-dialog-B184w1MK.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { H as Inbox, M as Mail, W as Globe, at as CircleCheck, d as Trash2 } from "../_libs/lucide-react.mjs";
import { a as WhatsAppIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { n as mailtoLink } from "./contact-CJR20nwm.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/plan-requests-BM2-ym_6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlanRequestsPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const load = (0, import_react.useCallback)(async () => {
		const { data, error } = await supabase.from("plan_requests").select("*").order("created_at", { ascending: false });
		if (error) return toast.error(error.message);
		setRows(data);
	}, []);
	(0, import_react.useEffect)(() => {
		load();
	}, [load]);
	async function markStatus(id, status) {
		const { error } = await supabase.from("plan_requests").update({ status }).eq("id", id);
		if (error) return toast.error(error.message);
		toast.success("Request updated");
		load();
	}
	async function confirmRemove() {
		if (!deleteTarget) return;
		const { error } = await supabase.from("plan_requests").delete().eq("id", deleteTarget.id);
		if (error) return toast.error(error.message);
		toast.success("Request deleted");
		setDeleteTarget(null);
		load();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Plan requests",
				icon: Inbox,
				title: "Incoming",
				accent: "requests",
				description: "Visitors requesting a custom Enterprise quote or hosting plan."
			}),
			rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24" }, i))
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border bg-card p-12 text-center text-sm text-muted-foreground",
				children: "No incoming requests yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3",
				children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "border-border bg-card p-5 shadow-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: r.full_name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											className: "border-primary/30 bg-primary/15 text-primary",
											children: r.plan
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											className: "text-xs",
											children: r.status
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
												className: "h-3 w-3",
												"aria-hidden": "true"
											}), r.email]
										}),
										r.website && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-mono",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
												className: "h-3 w-3",
												"aria-hidden": "true"
											}), r.website]
										}),
										r.company && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.company }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: new Date(r.created_at).toLocaleString()
										})
									]
								}),
								r.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2.5 text-sm leading-relaxed text-muted-foreground",
									children: r.message
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "outline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: mailtoLink(`ISS VisionHub — ${r.plan} plan`, `Hi ${r.full_name},\n\nThanks for your interest in our ${r.plan} plan.`),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), " Email"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "outline",
									className: "border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `https://wa.me/?text=${encodeURIComponent(`Hi ${r.full_name}, ISS VisionHub here about your ${r.plan} plan request.`)}`,
										target: "_blank",
										rel: "noopener noreferrer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
												className: "h-4 w-4 text-[#25D366]",
												"aria-hidden": "true"
											}),
											" ",
											"WhatsApp"
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => markStatus(r.id, "contacted"),
									children: "Mark contacted"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => markStatus(r.id, "converted"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), " Converted"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									"aria-label": `Delete plan request from ${r.full_name}`,
									onClick: () => setDeleteTarget(r),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
										className: "h-4 w-4 text-destructive",
										"aria-hidden": "true"
									})
								})
							]
						})]
					})
				}, r.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!deleteTarget,
				onOpenChange: (o) => {
					if (!o) setDeleteTarget(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Delete request from ",
					deleteTarget?.full_name,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This removes the inquiry record permanently." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "destructive",
					onClick: confirmRemove,
					children: "Delete request"
				})] })] })
			})
		]
	});
}
export { PlanRequestsPage as component };
