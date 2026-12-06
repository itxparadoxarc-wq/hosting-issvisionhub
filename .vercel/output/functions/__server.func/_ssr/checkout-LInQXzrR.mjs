import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as LoaderCircle, Q as CreditCard, ct as Check, dt as ArrowRight, ft as ArrowLeft, g as ShieldCheck, l as TriangleAlert, lt as Building2, m as Smartphone, rt as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as Logo } from "./Logo-Dku1EAzM.mjs";
import { t as Button } from "./button-DtdmR49x.mjs";
import { t as Card } from "./card-BAP2D7UF.mjs";
import { t as Input } from "./input-DMU-mJ9K.mjs";
import { t as Label } from "./label-DXJFWmyC.mjs";
import { n as findPlanBySlug, t as HOSTING_PLANS } from "./plans-DwNwduK1.mjs";
import { r as supportWaLink } from "./contact-CJR20nwm.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Route$12 } from "./router-hMk9wv4p.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/checkout-LInQXzrR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Only this exact card is accepted (NayaPay demo). */
var ACCEPTED = {
	number: "4782780036208596",
	exp: "08/28",
	cvc: "201"
};
function onlyDigits(v) {
	return v.replace(/\D/g, "");
}
function formatCardNumber(v) {
	return onlyDigits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}
function formatExp(v) {
	const d = onlyDigits(v).slice(0, 4);
	if (d.length <= 2) return d;
	return `${d.slice(0, 2)}/${d.slice(2)}`;
}
function CheckoutPage() {
	const { plan: planSlug } = Route$12.useSearch();
	const navigate = useNavigate();
	const plan = findPlanBySlug(planSlug) ?? HOSTING_PLANS.find((p) => p.slug === "business");
	const [step, setStep] = (0, import_react.useState)("details");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [company, setCompany] = (0, import_react.useState)("");
	const [website, setWebsite] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [cardNumber, setCardNumber] = (0, import_react.useState)("");
	const [cardName, setCardName] = (0, import_react.useState)("");
	const [cardExp, setCardExp] = (0, import_react.useState)("");
	const [cardCvc, setCardCvc] = (0, import_react.useState)("");
	const brand = (0, import_react.useMemo)(() => {
		if (onlyDigits(cardNumber) === ACCEPTED.number) return "nayapay";
		return "unknown";
	}, [cardNumber]);
	const tax = plan.priceMonthly > 0 ? Math.round(plan.priceMonthly * .05) : 0;
	const total = plan.priceMonthly + tax;
	function goDetailsNext() {
		if (!fullName.trim() || !email.trim()) {
			toast.error("Name and email are required");
			return;
		}
		setStep("payment");
	}
	function startCardPay() {
		const num = onlyDigits(cardNumber);
		const exp = cardExp.trim();
		const cvc = onlyDigits(cardCvc);
		if (num.length < 15 || !exp || cvc.length < 3) {
			toast.error("Enter full card details");
			return;
		}
		setStep("processing");
		window.setTimeout(() => {
			const ok = num === ACCEPTED.number && exp === ACCEPTED.exp && cvc === ACCEPTED.cvc;
			setStep(ok ? "success" : "declined");
		}, 2200);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[50vh]",
				style: { backgroundImage: "var(--gradient-glow)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-10 mx-auto flex max-w-3xl items-center justify-between px-6 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10 mx-auto max-w-3xl px-6 pb-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
							children: "Checkout"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-2 font-display text-3xl font-semibold tracking-tight",
							children: [
								plan.name,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient-brand",
									children: "plan"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: plan.tagline
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-[1fr_280px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border bg-card/80 p-6 shadow-card backdrop-blur",
						children: [
							step === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-semibold",
										children: "Your details"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Full name *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													className: "mt-1",
													value: fullName,
													onChange: (e) => setFullName(e.target.value),
													placeholder: "Ali Khan"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Email *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "email",
													className: "mt-1",
													value: email,
													onChange: (e) => setEmail(e.target.value),
													placeholder: "you@company.com"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: "Phone"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												className: "mt-1",
												value: phone,
												onChange: (e) => setPhone(e.target.value),
												placeholder: "03xx xxxxxxx"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: "Company"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												className: "mt-1",
												value: company,
												onChange: (e) => setCompany(e.target.value)
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Website (optional)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													className: "mt-1",
													value: website,
													onChange: (e) => setWebsite(e.target.value),
													placeholder: "yourdomain.com"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "w-full bg-gradient-brand font-semibold text-[oklch(0.14_0.03_250)] shadow-glow",
										onClick: goDetailsNext,
										children: ["Continue to payment ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
									})
								]
							}),
							step === "payment" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-xs text-muted-foreground hover:text-foreground",
										onClick: () => setStep("details"),
										children: "← Edit details"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-semibold",
										children: "Payment method"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Choose how you want to pay for this subscription."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setStep("easypaisa"),
											className: "flex items-start gap-3 rounded-xl border border-border bg-background/60 p-4 text-left transition hover:border-primary/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-5 w-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold",
												children: "Easypaisa transfer"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground",
												children: "Send to our Easypaisa account, then confirm with reference."
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setStep("card"),
											className: "flex items-start gap-3 rounded-xl border border-border bg-background/60 p-4 text-left transition hover:border-primary/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-5 w-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-semibold",
														children: "Card payment"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs text-muted-foreground",
														children: "SadaPay, NayaPay & Standard Chartered cards only."
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-2 flex flex-wrap gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
																children: "SadaPay"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
																children: "NayaPay"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
																children: "Standard Chartered"
															})
														]
													})
												]
											})]
										})]
									})
								]
							}),
							step === "easypaisa" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-xs text-muted-foreground hover:text-foreground",
										onClick: () => setStep("payment"),
										children: "← Change method"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-semibold",
										children: "Easypaisa transfer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-muted/30 p-4 text-sm space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Account title"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: "ISS VisionHub"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Easypaisa number"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono font-medium",
													children: "0371 9069998"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: "Amount"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold",
													children: ["PKR ", total.toLocaleString()]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "After transferring, send the screenshot on WhatsApp. We activate your plan within minutes."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: supportWaLink(`Hi ISS VisionHub — I paid PKR ${total.toLocaleString()} via Easypaisa for the ${plan.name} plan. Name: ${fullName}. Email: ${email}.`),
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500",
										children: "I've paid — send proof on WhatsApp"
									})
								]
							}),
							step === "card" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "text-xs text-muted-foreground hover:text-foreground",
										onClick: () => setStep("payment"),
										children: "← Change method"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-semibold",
											children: "Card details"
										}), brand === "nayapay" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-400 ring-1 ring-violet-500/30",
											children: "NayaPay"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											"Accepted: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SadaPay" }),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NayaPay" }),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Standard Chartered" }),
											" only. Other cards will be declined."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: "Card number"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												className: "mt-1 font-mono tracking-wider",
												inputMode: "numeric",
												autoComplete: "cc-number",
												placeholder: "XXXX XXXX XXXX XXXX",
												value: cardNumber,
												onChange: (e) => setCardNumber(formatCardNumber(e.target.value))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: "Name on card"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												className: "mt-1",
												autoComplete: "cc-name",
												value: cardName,
												onChange: (e) => setCardName(e.target.value)
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Expiry"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													className: "mt-1 font-mono",
													placeholder: "MM/YY",
													inputMode: "numeric",
													autoComplete: "cc-exp",
													value: cardExp,
													onChange: (e) => setCardExp(formatExp(e.target.value))
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-xs",
													children: "Security code"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													className: "mt-1 font-mono",
													placeholder: "CVC",
													inputMode: "numeric",
													autoComplete: "cc-csc",
													maxLength: 4,
													value: cardCvc,
													onChange: (e) => setCardCvc(onlyDigits(e.target.value).slice(0, 4))
												})] })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "w-full bg-gradient-brand font-semibold text-[oklch(0.14_0.03_250)] shadow-glow",
										onClick: startCardPay,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-2 h-4 w-4" }),
											" Pay PKR ",
											total.toLocaleString()
										]
									})
								]
							}),
							step === "processing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center justify-center gap-4 py-16 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-10 w-10 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-lg font-semibold",
									children: "Processing payment…"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "Contacting issuer. Do not close this window."
								})] })]
							}),
							step === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-4 py-10 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-8 w-8" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-xl font-semibold",
										children: "Payment successful"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: [
											"NayaPay card charged · ",
											plan.name,
											" plan activated for ",
											email || "your account",
											"."
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "mt-2",
										onClick: () => navigate({ to: "/auth" }),
										children: "Go to portal sign-in"
									})
								]
							}),
							step === "declined" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 py-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 shrink-0 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-destructive",
											children: "Card not accepted"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm text-destructive/90",
											children: [
												"This bank card is not supported on our gateway. We only accept",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SadaPay" }),
												", ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NayaPay" }),
												", and ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Standard Chartered" }),
												" cards."
											]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Pay via Easypaisa instead — fastest activation — or try a supported card."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-2 sm:flex-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											className: "flex-1 bg-emerald-600 hover:bg-emerald-500 text-white",
											onClick: () => setStep("easypaisa"),
											children: "Pay with Easypaisa"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											className: "flex-1",
											onClick: () => {
												setCardNumber("");
												setCardExp("");
												setCardCvc("");
												setStep("card");
											},
											children: "Try another card"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: supportWaLink(`Hi ISS VisionHub — card payment failed for ${plan.name}. I will pay manually. Name: ${fullName}. Email: ${email}. Amount: PKR ${total.toLocaleString()}.`),
										target: "_blank",
										rel: "noopener noreferrer",
										className: "block text-center text-xs text-muted-foreground hover:text-foreground",
										children: "Or message us on WhatsApp to pay manually →"
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "border-border bg-card/80 p-5 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
									children: "Order summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 font-display text-lg font-semibold",
									children: plan.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-1.5 text-xs text-muted-foreground",
									children: plan.features.slice(0, 5).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 h-3 w-3 shrink-0 text-primary" }), f]
									}, f))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-1 border-t border-border pt-3 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Subtotal"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: plan.priceMonthly > 0 ? `PKR ${plan.priceMonthly.toLocaleString()}` : "Custom" })]
										}),
										plan.priceMonthly > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Tax (est.)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["PKR ", tax.toLocaleString()] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between font-semibold pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total due today" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: plan.priceMonthly > 0 ? `PKR ${total.toLocaleString()}` : "Contact us" })]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[11px] text-muted-foreground px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-3.5 w-3.5" }), "Secure checkout · ISS VisionHub"]
						})]
					})]
				})]
			})
		]
	});
}
export { CheckoutPage as component };
