import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate, p as useSearch } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Logo } from "./router-FHc-wA7F.mjs";
import { I as LoaderCircle, J as EyeOff, mt as ArrowLeft, q as Eye } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-password-B5g6P9dg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const navigate = useNavigate();
	const { token, code } = useSearch({ from: "/reset-password" });
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(null);
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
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
		setErrorMsg(null);
		const fd = new FormData(e.currentTarget);
		const password = String(fd.get("password") || "");
		const confirm = String(fd.get("confirm") || "");
		if (password.length < 8) {
			setErrorMsg("Password must be at least 8 characters");
			return;
		}
		if (password !== confirm) {
			setErrorMsg("Passwords do not match");
			return;
		}
		setLoading(true);
		try {
			if (token) {
				setErrorMsg("This reset link format is no longer supported. Request a new reset link.");
				return;
			}
			const { error } = await supabase.auth.updateUser({ password });
			if (error) throw error;
			await supabase.auth.signOut({ scope: "local" });
			toast.success("Password updated — sign in with your new password.");
			navigate({
				to: "/auth",
				replace: true
			});
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Password update failed.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "relative flex min-h-screen items-center justify-center bg-background p-4 sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-8 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { asLink: true })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border bg-card p-6 sm:p-8 shadow-elevated",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-semibold",
						children: "Set a new password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-muted-foreground",
						children: ready === null ? "Verifying your reset link…" : ready ? "Choose a strong password of at least 8 characters." : "This reset link is invalid or expired. Request a new link from the sign-in page."
					}),
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "alert",
						className: "mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive",
						children: errorMsg
					}),
					ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit,
						noValidate: true,
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "rp-password",
									className: "text-xs font-medium",
									children: "New password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "rp-password",
										name: "password",
										type: showPw ? "text" : "password",
										autoComplete: "new-password",
										className: "h-11 bg-background/60 pr-10",
										required: true,
										minLength: 8
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPw((v) => !v),
										"aria-label": showPw ? "Hide password" : "Show password",
										className: "absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer",
										children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "rp-confirm",
									className: "text-xs font-medium",
									children: "Confirm password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "rp-confirm",
									name: "confirm",
									type: showPw ? "text" : "password",
									autoComplete: "new-password",
									className: "h-11 bg-background/60",
									required: true,
									minLength: 8
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: loading,
								className: "h-11 w-full bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
								children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : "Update password"
							})
						]
					}) : ready === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "h-11 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/auth",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), "Back to sign in"]
							})
						})
					}) : null
				]
			})]
		})
	});
}
export { ResetPasswordPage as component };
