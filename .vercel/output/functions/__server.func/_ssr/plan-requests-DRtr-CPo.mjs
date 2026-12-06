import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Badge } from "./badge-Cgu8Bq2o.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Skeleton } from "./skeleton-CrKfahKY.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { H as Inbox, M as Mail, U as Globe, d as Trash2, j as MessageCircle, rt as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as mailtoLink } from "./contact-CJR20nwm.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/plan-requests-DRtr-CPo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlanRequestsPage() {
	const [rows, setRows] = (0, import_react.useState)(null);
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
		toast.success("Updated");
		load();
	}
	async function remove(id) {
		if (!confirm("Delete this request?")) return;
		const { error } = await supabase.from("plan_requests").delete().eq("id", id);
		if (error) return toast.error(error.message);
		toast.success("Deleted");
		load();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-3 w-3 text-primary" }), " Plan requests"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
					children: ["Incoming ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-brand",
						children: "requests"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-sm text-muted-foreground",
					children: "Visitors from the landing page requesting a hosting plan."
				})
			]
		}), rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24" }, i))
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "p-12 text-center text-sm text-muted-foreground",
			children: "No requests yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border bg-card p-5 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: r.full_name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										className: "bg-primary/15 text-primary border-primary/30",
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
								className: "mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3 w-3" }), r.email]
									}),
									r.website && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-3 w-3" }), r.website]
									}),
									r.company && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.company }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(r.created_at).toLocaleString() })
								]
							}),
							r.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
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
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 mr-1" }), " Email"]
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
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-1" }), " WhatsApp"]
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
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 mr-1" }), " Converted"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => remove(r.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 text-destructive" })
							})
						]
					})]
				})
			}, r.id))
		})]
	});
}
export { PlanRequestsPage as component };
