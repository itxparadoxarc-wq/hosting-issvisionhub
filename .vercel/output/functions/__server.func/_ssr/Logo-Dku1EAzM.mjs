import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/Logo-Dku1EAzM.js
var import_jsx_runtime = require_jsx_runtime();
var logoUrl = "/logo.png";
function Logo({ collapsed = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative flex h-10 w-10 items-center justify-center rounded-lg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: logoUrl,
				alt: "ISS VisionHub",
				className: "h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]"
			})
		}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-display text-[15px] font-semibold tracking-tight",
				children: ["ISS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient-brand",
					children: "VisionHub"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground",
				children: "Hosting Portal"
			})]
		})]
	});
}
export { Logo as t };
