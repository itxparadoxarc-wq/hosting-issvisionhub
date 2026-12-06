import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-cwshh8xg.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Logo } from "./router-DKVrcI6-.mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { t as CONTACT } from "./contact-CJR20nwm.mjs";
import { B as KeyRound, I as LoaderCircle, J as EyeOff, W as Globe, g as ShieldCheck, mt as ArrowLeft, pt as ArrowRight, q as Eye, t as Zap } from "../_libs/lucide-react.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-Dl2ea99S.js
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
	email: stringType().trim().email("Enter a valid email address"),
	password: stringType().min(6, "Password must be at least 6 characters")
});
var signUpSchema = objectType({
	email: stringType().trim().email("Enter a valid email address"),
	password: stringType().min(8, "Password must be at least 8 characters"),
	code: stringType().trim().min(4, "Enter the access code you were given"),
	full_name: stringType().trim().min(1, "Enter your full name")
});
function authErrorMessage(error, fallback = "Unable to complete sign-in. Check your details and try again.") {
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
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [legalModal, setLegalModal] = (0, import_react.useState)(null);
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
	function switchTab(next) {
		setFormError(null);
		setTab(next);
	}
	async function onSignIn(e) {
		e.preventDefault();
		setFormError(null);
		const fd = new FormData(e.currentTarget);
		const parsed = signInSchema.safeParse({
			email: fd.get("email"),
			password: fd.get("password")
		});
		if (!parsed.success) {
			const msg = parsed.error.issues[0].message;
			setFormError(msg);
			return;
		}
		setLoading(true);
		const { data: signInData, error } = await supabase.auth.signInWithPassword(parsed.data).catch((err) => ({
			data: null,
			error: err
		}));
		setLoading(false);
		if (error) {
			const msg = authErrorMessage(error, "Sign in failed. Check your email and password.");
			setFormError(msg);
			return;
		}
		const userId = signInData?.user?.id ?? (await supabase.auth.getSession()).data.session?.user.id;
		if (!userId) {
			setFormError("Sign in failed. Please try again.");
			return;
		}
		const { data: profile } = await supabase.from("profiles").select("is_active").eq("id", userId).maybeSingle();
		if (!profile?.is_active) {
			await supabase.auth.signOut({ scope: "local" });
			setFormError("This account is not active. Contact ISS VisionHub support.");
			return;
		}
		toast.success("Welcome back");
		navigate({
			to: await resolveLandingRoute(),
			replace: true
		});
	}
	async function onSignUp(e) {
		e.preventDefault();
		setFormError(null);
		const fd = new FormData(e.currentTarget);
		const parsed = signUpSchema.safeParse({
			email: fd.get("email"),
			password: fd.get("password"),
			code: fd.get("code"),
			full_name: fd.get("full_name")
		});
		if (!parsed.success) {
			setFormError(parsed.error.issues[0].message);
			return;
		}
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
			if (msg.includes("access code") || msg.includes("required")) {
				setFormError("Invalid, expired, or already-used access code.");
				return;
			}
			setFormError(message);
			return;
		}
		const { error: signInErr } = await supabase.auth.signInWithPassword({
			email: parsed.data.email,
			password: parsed.data.password
		});
		if (signInErr) {
			setLoading(false);
			toast.success("Account created — check your email to confirm, then sign in.");
			switchTab("signin");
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
		setFormError(null);
		const fd = new FormData(e.currentTarget);
		const email = String(fd.get("email") || "").trim();
		if (!stringType().email().safeParse(email).success) {
			setFormError("Enter a valid email address");
			return;
		}
		setLoading(true);
		try {
			const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
			if (error) throw error;
			toast.success("If that email exists, a reset link is on its way.");
			switchTab("signin");
		} catch (err) {
			setFormError(err instanceof Error ? err.message : "Password reset failed.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "relative hidden flex-col justify-between overflow-hidden border-r border-border bg-gradient-surface p-12 lg:flex lg:w-[46%] xl:w-[50%]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0 bg-grid-pattern opacity-40",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0",
						style: { backgroundImage: "var(--gradient-glow)" },
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { asLink: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card/70 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), "Plans & pricing"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative max-w-lg space-y-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-2 w-2 rounded-full bg-gradient-brand",
									"aria-hidden": "true"
								}), "Managed Hosting Platform"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-5 font-display text-5xl font-semibold leading-[1.06] tracking-tight",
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
								className: "mt-4 text-base leading-relaxed text-muted-foreground",
								children: "Enterprise-grade hosting infrastructure, SSL automation, and billing — backed by the team at issvisionhub.online."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 gap-3",
							children: [
								{
									icon: Zap,
									title: "Instant deployments",
									body: "Global edge network and fast managed builds."
								},
								{
									icon: ShieldCheck,
									title: "Automatic SSL",
									body: "Certificates provisioned and renewed automatically."
								},
								{
									icon: Globe,
									title: "Custom domains",
									body: "Connect your brand domain with 24/7 monitoring."
								}
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3.5 rounded-xl border border-border bg-card/70 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-gradient-brand-soft",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, {
										className: "h-4.5 w-4.5 text-primary",
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-semibold text-foreground",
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "flex flex-1 flex-col items-center justify-center px-4 py-8 sm:p-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-6 flex items-center justify-between lg:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { asLink: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								className: "inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground hover:text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), "Plans"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "border-border bg-card p-6 sm:p-8 shadow-elevated",
							children: [
								tab !== "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "tablist",
									"aria-label": "Authentication mode",
									className: "mb-6 grid grid-cols-2 rounded-xl border border-border bg-background/60 p-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "tab",
										"aria-selected": tab === "signin",
										onClick: () => switchTab("signin"),
										className: `h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${tab === "signin" ? "bg-card text-foreground shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"}`,
										children: "Sign in"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "tab",
										"aria-selected": tab === "signup",
										onClick: () => switchTab("signup"),
										className: `h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${tab === "signup" ? "bg-card text-foreground shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"}`,
										children: "Activate account"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl font-semibold tracking-tight",
										children: tab === "signin" ? "Sign in to your portal" : tab === "signup" ? "Activate your account" : "Reset your password"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-sm text-muted-foreground",
										children: tab === "signin" ? "Access your domain status, SSL health, and invoices." : tab === "signup" ? "Enter your details and the one-time access code from ISS VisionHub." : "Enter your account email and we will send a password reset link."
									})]
								}),
								formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "alert",
									className: "mb-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive",
									children: formError
								}),
								tab === "signin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: onSignIn,
									noValidate: true,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											id: "signin-email",
											label: "Email",
											name: "email",
											type: "email",
											placeholder: "you@company.com",
											autoComplete: "email",
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordField, {
											id: "signin-password",
											label: "Password",
											name: "password",
											placeholder: "••••••••",
											autoComplete: "current-password",
											required: true,
											trailing: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => switchTab("forgot"),
												className: "text-xs font-medium text-muted-foreground hover:text-primary cursor-pointer",
												children: "Forgot password?"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
											loading,
											children: "Sign in"
										})
									]
								}),
								tab === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: onSignUp,
									noValidate: true,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											id: "signup-name",
											label: "Full name",
											name: "full_name",
											placeholder: "Ali Khan",
											autoComplete: "name",
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											id: "signup-email",
											label: "Email",
											name: "email",
											type: "email",
											placeholder: "you@company.com",
											autoComplete: "email",
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordField, {
											id: "signup-password",
											label: "Password",
											name: "password",
											placeholder: "Minimum 8 characters",
											autoComplete: "new-password",
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											id: "signup-code",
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
										})
									]
								}),
								tab === "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: onForgot,
									noValidate: true,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											id: "forgot-email",
											label: "Email",
											name: "email",
											type: "email",
											placeholder: "you@company.com",
											autoComplete: "email",
											required: true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
											loading,
											children: "Send reset link"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "ghost",
											className: "w-full h-10 text-xs text-muted-foreground hover:text-foreground",
											onClick: () => switchTab("signin"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), "Back to sign in"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-background/45 p-3.5 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
										className: "mt-0.5 h-4 w-4 shrink-0 text-primary",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Need a hosting plan or access code?",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/",
											className: "font-semibold text-primary hover:underline underline-offset-4",
											children: "Choose a plan"
										}),
										" ",
										"to get started in under a minute."
									] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-center text-xs text-muted-foreground",
							children: [
								"By continuing you agree to the ISS VisionHub",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLegalModal("terms"),
									className: "underline underline-offset-4 hover:text-primary cursor-pointer",
									children: "Terms"
								}),
								" ",
								"and",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLegalModal("privacy"),
									className: "underline underline-offset-4 hover:text-primary cursor-pointer",
									children: "Privacy Policy"
								}),
								"."
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!legalModal,
				onOpenChange: (open) => {
					if (!open) setLegalModal(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display",
						children: legalModal === "terms" ? "Managed Hosting Terms" : "Privacy Policy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
						"ISS VisionHub (",
						CONTACT.website.replace("https://", ""),
						")"
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 text-sm leading-relaxed text-muted-foreground",
						children: legalModal === "terms" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Hosting subscriptions are billed monthly in PKR. Services are provisioned using one-time portal activation codes after payment confirmation." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"You can request plan changes, domain updates, or cancellation anytime via the billing portal or WhatsApp (",
							CONTACT.whatsappNumber,
							")."
						] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We collect only the contact, domain, and billing information required to provision your hosting, send invoices, and provide support." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"For data inquiries or account deletion, email ",
							CONTACT.email,
							" or use Security settings inside your portal."
						] })] })
					})]
				})
			})
		]
	});
}
function Field({ id, label, name, type = "text", trailing, className, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				className: "text-xs font-medium",
				children: label
			}), trailing]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id,
			name,
			type,
			className: `h-11 bg-background/60 ${className ?? ""}`,
			...rest
		})]
	});
}
function PasswordField({ id, label, name, trailing, className, ...rest }) {
	const [visible, setVisible] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				className: "text-xs font-medium",
				children: label
			}), trailing]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id,
				name,
				type: visible ? "text" : "password",
				className: `h-11 bg-background/60 pr-10 ${className ?? ""}`,
				...rest
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setVisible((v) => !v),
				"aria-label": visible ? "Hide password" : "Show password",
				className: "absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer",
				children: visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
			})]
		})]
	});
}
function SubmitButton({ loading, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "submit",
		disabled: loading,
		className: "group h-11 w-full bg-gradient-brand text-primary-foreground shadow-glow hover:opacity-95",
		children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "h-4 w-4 animate-spin",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-2 font-semibold",
			children: [
				children,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
					className: "h-4 w-4 transition-transform group-hover:translate-x-0.5",
					"aria-hidden": "true"
				})
			]
		})
	});
}
export { AuthPage as component };
