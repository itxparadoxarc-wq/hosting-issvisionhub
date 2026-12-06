import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Logo } from "./Logo-Dku1EAzM.mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { B as KeyRound, F as LoaderCircle, U as Globe, dt as ArrowRight, g as ShieldCheck, t as Zap } from "../_libs/lucide-react.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-Cnc12RmJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Resolve the correct landing route for the currently signed-in user.
* Admins → /admin, clients → /dashboard.
*/
async function resolveLandingRoute() {
	const { data: u } = await supabase.auth.getSession().then((r) => ({ data: { user: r.data.session?.user ?? null } }));
	if (!u.user) return "/dashboard";
	const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin").maybeSingle();
	return data ? "/admin" : "/dashboard";
}
var signInSchema = objectType({
	email: stringType().trim().email(),
	password: stringType().min(6, "Password must be at least 6 characters")
});
var signUpSchema = objectType({
	email: stringType().trim().email(),
	password: stringType().min(8, "Password must be at least 8 characters"),
	code: stringType().trim().min(4, "Enter the access code you were given"),
	full_name: stringType().trim().min(1, "Enter your name")
});
function authErrorMessage(error, fallback = "Something went wrong. Please try again.") {
	if (typeof error === "string" && error.trim()) return error;
	if (error instanceof Error && error.message.trim()) return error.message;
	if (typeof error === "object" && error !== null && "message" in error) {
		const message = String(error.message ?? "").trim();
		if (message) return message;
	}
	if (typeof error === "object" && error !== null && "error_description" in error) {
		const message = String(error.error_description ?? "").trim();
		if (message) return message;
	}
	if (typeof error === "object" && error !== null && "code" in error) {
		const code = String(error.code ?? "").trim();
		if (code) return `Authentication error: ${code}`;
	}
	return fallback;
}
function AuthPage() {
	const navigate = useNavigate();
	const [tab, setTab] = (0, import_react.useState)("signin");
	const [loading, setLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(async ({ data, error }) => {
			if (error) {
				supabase.auth.signOut({ scope: "local" });
				return;
			}
			if (data.session?.user) navigate({
				to: await resolveLandingRoute(),
				replace: true
			});
		}).catch(() => {
			supabase.auth.signOut({ scope: "local" });
		});
	}, [navigate]);
	async function onSignIn(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const parsed = signInSchema.safeParse({
			email: fd.get("email"),
			password: fd.get("password")
		});
		if (!parsed.success) return toast.error(parsed.error.issues[0].message);
		setLoading(true);
		const { data: signInData, error } = await supabase.auth.signInWithPassword(parsed.data).catch((err) => ({
			data: null,
			error: err
		}));
		setLoading(false);
		if (error) return toast.error(authErrorMessage(error, "Sign in failed. Check your email and password."));
		const userId = signInData?.user?.id ?? (await supabase.auth.getSession()).data.session?.user.id;
		if (!userId) return toast.error("Sign in failed. Please try again.");
		const { data: profile } = await supabase.from("profiles").select("is_active").eq("id", userId).maybeSingle();
		if (!profile?.is_active) {
			await supabase.auth.signOut({ scope: "local" });
			return toast.error("This account is not active. Contact ISS VisionHub support.");
		}
		toast.success("Welcome back");
		navigate({
			to: await resolveLandingRoute(),
			replace: true
		});
	}
	async function onSignUp(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const parsed = signUpSchema.safeParse({
			email: fd.get("email"),
			password: fd.get("password"),
			code: fd.get("code"),
			full_name: fd.get("full_name")
		});
		if (!parsed.success) return toast.error(parsed.error.issues[0].message);
		setLoading(true);
		const code = parsed.data.code.trim().toUpperCase();
		const { error } = await supabase.auth.signUp({
			email: parsed.data.email,
			password: parsed.data.password,
			options: {
				emailRedirectTo: `${window.location.origin}/dashboard`,
				data: {
					full_name: parsed.data.full_name,
					access_code: code
				}
			}
		}).catch((err) => ({
			data: null,
			error: err
		}));
		if (error) {
			setLoading(false);
			const message = authErrorMessage(error, "Account activation failed.");
			const msg = message.toLowerCase();
			if (msg.includes("access code") || msg.includes("required")) return toast.error("Invalid, expired or already-used access code.");
			return toast.error(message);
		}
		const { error: signInErr } = await supabase.auth.signInWithPassword({
			email: parsed.data.email,
			password: parsed.data.password
		});
		if (signInErr) {
			setLoading(false);
			toast.success("Account created — check your email to confirm, then sign in.");
			setTab("signin");
			return;
		}
		setLoading(false);
		toast.success("Account activated");
		navigate({
			to: await resolveLandingRoute(),
			replace: true
		});
	}
	async function onForgot(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const email = String(fd.get("email") || "");
		if (!stringType().email().safeParse(email).success) return toast.error("Enter a valid email");
		setLoading(true);
		try {
			const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
			if (error) throw error;
			toast.success("If that email exists, a reset link is on its way.");
			setTab("signin");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Password reset failed.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative hidden lg:flex lg:w-[46%] xl:w-[52%] flex-col justify-between overflow-hidden border-r border-border p-12 bg-gradient-surface",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 pointer-events-none",
					style: { backgroundImage: "var(--gradient-glow)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative space-y-8 max-w-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-muted-foreground backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-gradient-brand" }), "Managed Hosting Platform"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 font-display text-5xl leading-[1.05] font-semibold tracking-tight",
							children: [
								"Deploy at the speed of ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient-brand",
									children: "vision"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base text-muted-foreground",
							children: "Enterprise-grade infrastructure, wrapped in the ISS VisionHub experience."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-3",
						children: [
							{
								icon: Zap,
								title: "Instant deployments",
								body: "Global edge network, sub-second builds."
							},
							{
								icon: ShieldCheck,
								title: "Automatic SSL",
								body: "Free certificates, renewed automatically."
							},
							{
								icon: Globe,
								title: "Custom domains",
								body: "Connect your brand in a single click."
							}
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 rounded-xl border border-border bg-card/50 p-4 backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "h-4.5 w-4.5 text-primary" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-semibold",
								children: f.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: f.body
							})] })]
						}, f.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative text-xs text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ISS VisionHub · Turning Vision into Success"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex flex-1 items-center justify-center p-6 sm:p-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:hidden mb-8 flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "glass-panel shadow-elevated p-6 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold tracking-tight",
									children: tab === "signin" ? "Sign in to your portal" : tab === "signup" ? "Activate your account" : "Reset your password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm text-muted-foreground",
									children: tab === "signin" ? "Access your projects, domains and deployments." : tab === "signup" ? "Enter your details and the one-time access code from your account manager." : "We'll email you a secure reset link."
								})]
							}),
							tab === "signin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: onSignIn,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Email",
										name: "email",
										type: "email",
										placeholder: "you@company.com",
										autoComplete: "email",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Password",
										name: "password",
										type: "password",
										placeholder: "••••••••",
										autoComplete: "current-password",
										required: true,
										trailing: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setTab("forgot"),
											className: "text-xs text-muted-foreground hover:text-primary",
											children: "Forgot?"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
										loading,
										children: "Sign in"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setTab("signup"),
										className: "w-full text-center text-xs text-muted-foreground hover:text-primary",
										children: ["Have an access code? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-primary",
											children: "Activate account →"
										})]
									})
								]
							}),
							tab === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: onSignUp,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Full name",
										name: "full_name",
										placeholder: "Ada Lovelace",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Email",
										name: "email",
										type: "email",
										placeholder: "you@company.com",
										autoComplete: "email",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Password",
										name: "password",
										type: "password",
										placeholder: "Min. 8 characters",
										autoComplete: "new-password",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "One-time access code",
										name: "code",
										placeholder: "XXXX-XXXX-XXXX",
										autoComplete: "off",
										required: true,
										className: "font-mono uppercase tracking-widest"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
										loading,
										children: "Activate account"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTab("signin"),
										className: "w-full text-center text-xs text-muted-foreground hover:text-primary",
										children: "← Back to sign in"
									})
								]
							}),
							tab === "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: onForgot,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Email",
										name: "email",
										type: "email",
										placeholder: "you@company.com",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
										loading,
										children: "Send reset link"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTab("signin"),
										className: "w-full text-center text-xs text-muted-foreground hover:text-primary",
										children: "← Back to sign in"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-start gap-2 rounded-lg border border-border bg-background/40 p-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign-ups require a one-time access code issued by an ISS VisionHub administrator." })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-center text-xs text-muted-foreground",
						children: [
							"By continuing you agree to the ISS VisionHub",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "underline underline-offset-4 hover:text-primary",
								children: "Terms"
							}),
							" ",
							"and",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "underline underline-offset-4 hover:text-primary",
								children: "Privacy Policy"
							}),
							"."
						]
					})
				]
			})
		})]
	});
}
function Field({ label, name, type = "text", trailing, className, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: name,
				className: "text-xs font-medium",
				children: label
			}), trailing]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id: name,
			name,
			type,
			className: `h-11 bg-background/60 ${className ?? ""}`,
			...rest
		})]
	});
}
function SubmitButton({ loading, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "submit",
		disabled: loading,
		className: "group h-11 w-full bg-gradient-brand text-[oklch(0.14_0.03_250)] hover:opacity-95 shadow-glow",
		children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-2 font-semibold",
			children: [
				children,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5" })
			]
		})
	});
}
export { AuthPage as component };
