import { r as cn } from "./button-Dzepmjct.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/StatCard-B6zGrscR.js
var import_jsx_runtime = require_jsx_runtime();
function StatCard({ label, value, delta, deltaTone = "positive", icon: Icon, hint, accent = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40", accent && "border-primary/40 ring-brand"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 truncate font-display text-2xl font-semibold tracking-tight tabular-nums",
						children: value
					}),
					hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-xs text-muted-foreground",
						children: hint
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-5 w-5 text-primary",
					"aria-hidden": "true"
				})
			})]
		}), delta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-3 flex items-center gap-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("inline-flex items-center rounded-full px-2 py-0.5 font-medium tabular-nums", deltaTone === "positive" && "bg-success/15 text-success", deltaTone === "negative" && "bg-destructive/15 text-destructive", deltaTone === "neutral" && "bg-muted text-muted-foreground"),
				children: delta
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: "vs last 30d"
			})]
		})]
	});
}
export { StatCard as t };
