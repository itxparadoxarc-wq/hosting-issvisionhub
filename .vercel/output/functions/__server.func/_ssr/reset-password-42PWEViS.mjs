import { r as __toESM } from "../_runtime.mjs";
import { f as useNavigate, p as useSearch } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Logo } from "./Logo-Dku1EAzM.mjs";
import { F as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-password-42PWEViS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const navigate = useNavigate();
	const { token, code } = useSearch({ from: "/reset-password" });
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		async function prepare() {
			if (code) await supabase.auth.exchangeCodeForSession(code).catch(() => null);
			const { data } = await supabase.auth.getSession();
			if (alive) setReady(Boolean(data.session));
		}
		prepare();
		return () => {
			alive = false;
		};
	}, [code]);
	async function onSubmit(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const password = String(fd.get("password") || "");
		const confirm = String(fd.get("confirm") || "");
		if (password.length < 8) return toast.error("Password must be at least 8 characters");
		if (password !== confirm) return toast.error("Passwords do not match");
		setLoading(true);
		try {
			if (token) {
				toast.error("This reset link format is no longer supported. Request a new reset link.");
				return;
			}
			const { error } = await supabase.auth.updateUser({ password });
			if (error) throw error;
			await supabase.auth.signOut({ scope: "local" });
			toast.success("Password updated — please sign in.");
			navigate({
				to: "/auth",
				replace: true
			});
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Reset failed");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-8 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-panel shadow-elevated p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold",
						children: "Set a new password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-muted-foreground",
						children: ready ? "Choose a strong password you haven't used before." : "This link is invalid or expired. Request a new one from the sign-in page."
					}),
					ready && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit,
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									className: "text-xs font-medium",
									children: "New password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									name: "password",
									type: "password",
									className: "h-11 bg-background/60",
									required: true,
									minLength: 8
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "confirm",
									className: "text-xs font-medium",
									children: "Confirm password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "confirm",
									name: "confirm",
									type: "password",
									className: "h-11 bg-background/60",
									required: true,
									minLength: 8
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: loading,
								className: "h-11 w-full bg-gradient-brand text-[oklch(0.14_0.03_250)] shadow-glow font-semibold",
								children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : "Update password"
							})
						]
					})
				]
			})]
		})
	});
}
export { ResetPasswordPage as component };
