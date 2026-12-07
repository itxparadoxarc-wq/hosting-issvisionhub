import { r as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as Lock, I as LoaderCircle, J as EyeOff, M as Mail, at as CircleCheck, dt as Building2, et as CreditCard, g as ShieldCheck, l as TriangleAlert, lt as ChevronDown, mt as ArrowLeft, pt as ArrowRight, q as Eye, tt as Copy, ut as Check } from "../_libs/lucide-react.mjs";
import { a as Logo, r as Route$12 } from "./router-FHc-wA7F.mjs";
import { a as WhatsAppIcon, n as SadaPayIcon, r as StandardCharteredIcon, t as NayaPayIcon } from "./PaymentBrandIcons-B1zLjzmZ.mjs";
import { t as Button } from "./button-Dzepmjct.mjs";
import { t as Card } from "./card-CmoncDWS.mjs";
import { t as Input } from "./input-HLOrcZvF.mjs";
import { t as Label } from "./label-9NS3jn5m.mjs";
import { t as Textarea } from "./textarea-BBWc-t5D.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C4qdpxtw.mjs";
import { n as findPlanBySlug, t as HOSTING_PLANS } from "./plans-CelUbJkt.mjs";
import { n as mailtoLink, r as supportWaLink, t as CONTACT } from "./contact-CJR20nwm.mjs";
import { t as supabase } from "./client-kYOMGvk2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { y as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/checkout-DCEaYz_9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Only this exact card is accepted (NayaPay demo). */
var ACCEPTED = {
	number: "4782780036208596",
	exp: "08/28",
	cvc: "201"
};
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
function makeOrderRef() {
	const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	let code = "IVH-";
	for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * 32)];
	return code;
}
function CheckoutPage() {
	const { plan: planSlug } = Route$12.useSearch();
	const navigate = useNavigate();
	const availablePlans = HOSTING_PLANS;
	const plan = findPlanBySlug(planSlug, availablePlans) ?? availablePlans.find((p) => p.slug === "business") ?? HOSTING_PLANS.find((p) => p.slug === "business");
	const isCustomEnterprise = plan.priceMonthly <= 0;
	const [step, setStep] = (0, import_react.useState)("details");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [company, setCompany] = (0, import_react.useState)("");
	const [website, setWebsite] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [detailsErrors, setDetailsErrors] = (0, import_react.useState)({});
	const [quoteNotes, setQuoteNotes] = (0, import_react.useState)("");
	const [quoteSending, setQuoteSending] = (0, import_react.useState)(false);
	const [quoteSent, setQuoteSent] = (0, import_react.useState)(false);
	const [nayapayTxId, setNayapayTxId] = (0, import_react.useState)("");
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [cardNumber, setCardNumber] = (0, import_react.useState)("");
	const [cardName, setCardName] = (0, import_react.useState)("");
	const [cardExp, setCardExp] = (0, import_react.useState)("");
	const [cardCvc, setCardCvc] = (0, import_react.useState)("");
	const [showCvc, setShowCvc] = (0, import_react.useState)(false);
	const [cardErrors, setCardErrors] = (0, import_react.useState)({});
	const [submittingPayment, setSubmittingPayment] = (0, import_react.useState)(false);
	const [orderRef, setOrderRef] = (0, import_react.useState)("");
	const fullNameRef = (0, import_react.useRef)(null);
	const emailRef = (0, import_react.useRef)(null);
	const phoneRef = (0, import_react.useRef)(null);
	const cardNumberRef = (0, import_react.useRef)(null);
	const cardNameRef = (0, import_react.useRef)(null);
	const cardExpRef = (0, import_react.useRef)(null);
	const cardCvcRef = (0, import_react.useRef)(null);
	const stepHeadingRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setQuoteSent(false);
	}, [plan.slug]);
	const brand = (0, import_react.useMemo)(() => {
		if (onlyDigits(cardNumber) === ACCEPTED.number) return "nayapay";
		return "unknown";
	}, [cardNumber]);
	const isCardStep = step === "card" || step === "processing" || step === "declined";
	const cardFee = plan.priceMonthly > 0 ? 300 : 0;
	const nayapayTotal = plan.priceMonthly;
	const cardTotal = plan.priceMonthly + cardFee;
	const tax = isCardStep ? cardFee : 0;
	const total = isCardStep ? cardTotal : nayapayTotal;
	const currentStepIndex = step === "details" ? 0 : step === "payment" ? 1 : step === "nayapay" || step === "card" || step === "processing" || step === "declined" ? 2 : 3;
	function handlePlanChange(nextSlug) {
		navigate({
			to: "/checkout",
			search: { plan: nextSlug },
			replace: true
		});
		if (step === "success") {
			setStep("details");
			setOrderRef("");
		}
	}
	async function copyField(id, value, label) {
		try {
			await navigator.clipboard.writeText(value);
			setCopiedId(id);
			toast.success(`${label} copied`);
			window.setTimeout(() => {
				setCopiedId((cur) => cur === id ? null : cur);
			}, 1500);
		} catch {
			toast.error("Copy failed — select and copy manually");
		}
	}
	function validateDetails(e) {
		e.preventDefault();
		const errs = {};
		if (!fullName.trim()) errs.fullName = "Enter your full name";
		if (!email.trim()) errs.email = "Enter your email address for portal activation";
		else if (!EMAIL_RE.test(email.trim())) errs.email = "Enter a valid email address (example: ali@company.com)";
		if (phone.trim() && onlyDigits(phone).length < 7) errs.phone = "Enter a valid phone number or leave this blank";
		setDetailsErrors(errs);
		if (Object.keys(errs).length > 0) {
			if (errs.fullName) fullNameRef.current?.focus();
			else if (errs.email) emailRef.current?.focus();
			else if (errs.phone) phoneRef.current?.focus();
			return;
		}
		if (!cardName.trim()) setCardName(fullName.trim());
		setStep("payment");
		window.setTimeout(() => stepHeadingRef.current?.focus(), 0);
	}
	async function submitEnterpriseQuote(e) {
		e.preventDefault();
		const errs = {};
		if (!fullName.trim()) errs.fullName = "Enter your full name";
		if (!email.trim() || !EMAIL_RE.test(email.trim())) errs.email = "Enter a valid email address";
		setDetailsErrors(errs);
		if (Object.keys(errs).length > 0) {
			if (errs.fullName) fullNameRef.current?.focus();
			else if (errs.email) emailRef.current?.focus();
			return;
		}
		setQuoteSending(true);
		const { error } = await supabase.from("plan_requests").insert({
			full_name: fullName.trim(),
			email: email.trim(),
			company: company.trim() || null,
			website: website.trim() || null,
			plan: plan.name,
			message: quoteNotes.trim() || (phone.trim() ? `Phone: ${phone.trim()}` : null)
		});
		setQuoteSending(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		setQuoteSent(true);
		toast.success("Custom quote request sent");
	}
	function startCardPay(e) {
		e.preventDefault();
		if (submittingPayment || step === "processing") return;
		const num = onlyDigits(cardNumber);
		const exp = cardExp.trim();
		const cvc = onlyDigits(cardCvc);
		const errs = {};
		if (num.length < 15) errs.cardNumber = "Enter the full 16-digit card number";
		const expMatch = exp.match(/^(\d{2})\/(\d{2})$/);
		if (!expMatch) errs.cardExp = "Enter expiry as MM/YY";
		else {
			const mm = Number(expMatch[1]);
			if (mm < 1 || mm > 12) errs.cardExp = "Enter a month from 01 to 12";
		}
		if (cvc.length < 3) errs.cardCvc = "Enter the 3 or 4 digit security code";
		setCardErrors(errs);
		if (Object.keys(errs).length > 0) {
			if (errs.cardNumber) cardNumberRef.current?.focus();
			else if (errs.cardName) cardNameRef.current?.focus();
			else if (errs.cardExp) cardExpRef.current?.focus();
			else if (errs.cardCvc) cardCvcRef.current?.focus();
			return;
		}
		setSubmittingPayment(true);
		setStep("processing");
		window.setTimeout(() => {
			const ok = num === ACCEPTED.number && exp === ACCEPTED.exp && cvc === ACCEPTED.cvc;
			setSubmittingPayment(false);
			if (ok) {
				setOrderRef((prev) => prev || makeOrderRef());
				setStep("success");
			} else setStep("declined");
			window.setTimeout(() => stepHeadingRef.current?.focus(), 0);
		}, 1800);
	}
	const nayapayWaMessage = [
		`Hi ISS VisionHub — I paid PKR ${total.toLocaleString()} via NayaPay (03499876739 / Ibtsam Anser) for the ${plan.name} plan.`,
		`Name: ${fullName || "—"}`,
		`Email: ${email || "—"}`,
		website.trim() ? `Website: ${website.trim()}` : null,
		nayapayTxId.trim() ? `NayaPay TID: ${nayapayTxId.trim()}` : null
	].filter(Boolean).join(" | ");
	const steps = [
		{ label: "Details" },
		{ label: "Method" },
		{ label: "Payment" },
		{ label: "Confirmed" }
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-x-clip bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-pattern opacity-40",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[420px]",
				style: { backgroundImage: "var(--gradient-glow)" },
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-border bg-background/95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { asLink: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden items-center gap-1.5 text-xs text-muted-foreground sm:inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "h-3.5 w-3.5 text-primary",
								"aria-hidden": "true"
							}), "Secure checkout"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), "Back to plans"]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "relative z-10 mx-auto max-w-5xl px-4 pt-8 pb-20 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-semibold uppercase tracking-[0.16em] text-primary",
								children: "ISS VisionHub Checkout"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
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
						] }), !isCustomEnterprise && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "Checkout progress",
							className: "grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5",
							children: steps.map((s, idx) => {
								const done = currentStepIndex > idx;
								const active = currentStepIndex === idx;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 sm:gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: !(step !== "processing" && step !== "success" && idx < currentStepIndex && idx <= 1),
										onClick: () => {
											if (idx === 0) setStep("details");
											if (idx === 1) setStep("payment");
										},
										"aria-current": active ? "step" : void 0,
										className: `inline-flex w-full items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors sm:w-auto sm:justify-start ${active ? "border border-primary bg-primary/20 font-semibold text-foreground" : done ? "border border-success/40 bg-success/10 text-success hover:bg-success/15 cursor-pointer" : "border border-border bg-card/50 text-muted-foreground"} disabled:cursor-default`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${active ? "bg-primary text-primary-foreground" : done ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}`,
											children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "h-3 w-3",
												"aria-hidden": "true"
											}) : idx + 1
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: s.label
										})]
									}), idx < steps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden h-px w-3 bg-border sm:block",
										"aria-hidden": "true"
									})]
								}, s.label);
							})
						})]
					}),
					!isCustomEnterprise && step !== "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 lg:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "overflow-hidden border-border bg-card shadow-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
									className: "flex w-full list-none items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground",
											children: ["Order summary · ", plan.name]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 font-display text-base font-semibold tabular-nums",
											children: [
												"Total due today:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "whitespace-nowrap text-primary",
													children: ["PKR ", total.toLocaleString()]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-background/60 px-2.5 py-1 text-xs font-medium text-primary",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "group-open:hidden",
												children: "Details"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden group-open:inline",
												children: "Hide"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
												className: "h-3.5 w-3.5 transition-transform group-open:rotate-180",
												"aria-hidden": "true"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4 border-t border-border p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderSummaryContent, {
										plan,
										plans: availablePlans,
										tax,
										total,
										onPlanChange: handlePlanChange,
										locked: step === "processing"
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "border-border bg-card p-5 sm:p-7 shadow-elevated",
							children: isCustomEnterprise ? quoteSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5 py-6 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
											className: "h-8 w-8",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl font-semibold",
										children: "Quote request received"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 mx-auto max-w-md text-sm text-muted-foreground",
										children: [
											"Our team will review your requirements for",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: email
											}),
											" and reply with a tailored SLA and invoice link."
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-3 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: supportWaLink(`Hi ISS VisionHub — I just submitted an Enterprise quote request. Name: ${fullName}, Email: ${email}.`),
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
												className: "h-4 w-4",
												"aria-hidden": "true"
											}), "Fast-track on WhatsApp"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											className: "h-11",
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/",
												children: "Back to plans"
											})
										})]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submitEnterpriseQuote,
								noValidate: true,
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl font-semibold",
										children: "Request an Enterprise quote"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "Enterprise plans use custom infrastructure and SLA pricing. Tell us about your setup or switch to a standard monthly plan on the right."
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-4 sm:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "ent-name",
														className: "text-xs font-medium",
														children: "Full name *"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "ent-name",
														ref: fullNameRef,
														autoComplete: "name",
														value: fullName,
														onChange: (e) => {
															setFullName(e.target.value);
															if (detailsErrors.fullName) setDetailsErrors((p) => ({
																...p,
																fullName: void 0
															}));
														},
														"aria-invalid": Boolean(detailsErrors.fullName),
														"aria-describedby": detailsErrors.fullName ? "ent-name-err" : void 0,
														placeholder: "Ali Khan",
														className: "mt-1.5 h-11 bg-background/60"
													}),
													detailsErrors.fullName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														id: "ent-name-err",
														className: "mt-1 text-xs text-destructive",
														children: detailsErrors.fullName
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "ent-email",
													className: "text-xs font-medium",
													children: "Work email *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "ent-email",
													ref: emailRef,
													type: "email",
													autoComplete: "email",
													value: email,
													onChange: (e) => {
														setEmail(e.target.value);
														if (detailsErrors.email) setDetailsErrors((p) => ({
															...p,
															email: void 0
														}));
													},
													"aria-invalid": Boolean(detailsErrors.email),
													"aria-describedby": detailsErrors.email ? "ent-email-err" : void 0,
													placeholder: "you@company.com",
													className: "mt-1.5 h-11 bg-background/60"
												}),
												detailsErrors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													id: "ent-email-err",
													className: "mt-1 text-xs text-destructive",
													children: detailsErrors.email
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "ent-phone",
												className: "text-xs font-medium",
												children: "WhatsApp / Phone"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "ent-phone",
												type: "tel",
												inputMode: "tel",
												autoComplete: "tel",
												value: phone,
												onChange: (e) => setPhone(e.target.value),
												placeholder: "+92 300 123 4567",
												className: "mt-1.5 h-11 bg-background/60"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "ent-company",
												className: "text-xs font-medium",
												children: "Company"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "ent-company",
												autoComplete: "organization",
												value: company,
												onChange: (e) => setCompany(e.target.value),
												placeholder: "Acme Pvt Ltd",
												className: "mt-1.5 h-11 bg-background/60"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "ent-website",
												className: "text-xs font-medium",
												children: "Website"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "ent-website",
												autoComplete: "url",
												value: website,
												onChange: (e) => setWebsite(e.target.value),
												placeholder: "yourdomain.com",
												className: "mt-1.5 h-11 bg-background/60"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "ent-notes",
													className: "text-xs font-medium",
													children: "Infrastructure notes"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
													id: "ent-notes",
													rows: 3,
													value: quoteNotes,
													onChange: (e) => setQuoteNotes(e.target.value),
													placeholder: "Expected sites, traffic volume, custom uptime SLA...",
													className: "mt-1.5 bg-background/60"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										disabled: quoteSending,
										className: "h-12 w-full bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
										children: quoteSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-4 w-4 animate-spin",
											"aria-hidden": "true"
										}), "Sending request…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Request custom quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})] })
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								step === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: validateDetails,
									noValidate: true,
									className: "space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											ref: stepHeadingRef,
											tabIndex: -1,
											className: "font-display text-xl font-semibold outline-none",
											children: "1. Account & billing details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: "Guest checkout — we will email your portal activation code and receipt here."
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-4 sm:grid-cols-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "co-fullname",
															className: "text-xs font-medium",
															children: "Full name *"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "co-fullname",
															name: "name",
															ref: fullNameRef,
															autoComplete: "name",
															value: fullName,
															onChange: (e) => {
																setFullName(e.target.value);
																if (detailsErrors.fullName) setDetailsErrors((p) => ({
																	...p,
																	fullName: void 0
																}));
															},
															"aria-invalid": Boolean(detailsErrors.fullName),
															"aria-describedby": detailsErrors.fullName ? "co-fullname-err" : void 0,
															placeholder: "Ali Khan",
															className: "mt-1.5 h-11 bg-background/60"
														}),
														detailsErrors.fullName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															id: "co-fullname-err",
															className: "mt-1.5 text-xs text-destructive",
															children: detailsErrors.fullName
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "co-email",
															className: "text-xs font-medium",
															children: "Email address *"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "co-email",
															name: "email",
															ref: emailRef,
															type: "email",
															autoComplete: "email",
															value: email,
															onChange: (e) => {
																setEmail(e.target.value);
																if (detailsErrors.email) setDetailsErrors((p) => ({
																	...p,
																	email: void 0
																}));
															},
															"aria-invalid": Boolean(detailsErrors.email),
															"aria-describedby": detailsErrors.email ? "co-email-err" : "co-email-hint",
															placeholder: "you@company.com",
															className: "mt-1.5 h-11 bg-background/60"
														}),
														detailsErrors.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															id: "co-email-err",
															className: "mt-1.5 text-xs text-destructive",
															children: detailsErrors.email
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															id: "co-email-hint",
															className: "mt-1 text-xs text-muted-foreground",
															children: "Used for invoices and your one-time portal activation code."
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "co-phone",
														className: "text-xs font-medium",
														children: "WhatsApp / Phone (optional)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "co-phone",
														name: "tel",
														ref: phoneRef,
														type: "tel",
														inputMode: "tel",
														autoComplete: "tel",
														value: phone,
														onChange: (e) => {
															setPhone(e.target.value);
															if (detailsErrors.phone) setDetailsErrors((p) => ({
																...p,
																phone: void 0
															}));
														},
														"aria-invalid": Boolean(detailsErrors.phone),
														"aria-describedby": detailsErrors.phone ? "co-phone-err" : void 0,
														placeholder: "+92 300 123 4567",
														className: "mt-1.5 h-11 bg-background/60"
													}),
													detailsErrors.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														id: "co-phone-err",
														className: "mt-1.5 text-xs text-destructive",
														children: detailsErrors.phone
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "co-company",
													className: "text-xs font-medium",
													children: "Brand / Company (optional)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "co-company",
													name: "organization",
													autoComplete: "organization",
													value: company,
													onChange: (e) => setCompany(e.target.value),
													placeholder: "Acme Studio",
													className: "mt-1.5 h-11 bg-background/60"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "co-website",
														className: "text-xs font-medium",
														children: "Website domain (optional)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "co-website",
														name: "url",
														autoComplete: "url",
														value: website,
														onChange: (e) => setWebsite(e.target.value),
														placeholder: "yourdomain.com",
														className: "mt-1.5 h-11 bg-background/60 font-mono"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "submit",
											className: "h-12 w-full bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95",
											children: [
												"Continue to payment method",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
													className: "h-4 w-4",
													"aria-hidden": "true"
												})
											]
										})
									]
								}),
								step === "payment" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-4 py-3 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground",
														children: "Billing to "
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-foreground",
														children: fullName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-muted-foreground",
														children: [" · ", email]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "sm",
												className: "h-8 text-xs text-primary hover:text-primary",
												onClick: () => setStep("details"),
												children: "Edit details"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											ref: stepHeadingRef,
											tabIndex: -1,
											className: "font-display text-xl font-semibold outline-none",
											children: "2. Choose payment method"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: [
												"NayaPay:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-foreground",
													children: ["PKR ", nayapayTotal.toLocaleString()]
												}),
												" (0% tax) · Card:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-foreground",
													children: ["PKR ", cardTotal.toLocaleString()]
												}),
												" (incl. PKR 300 processing fee)."
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setStep("nayapay"),
												className: "group flex w-full items-start gap-4 rounded-2xl border border-border bg-background/55 p-4 sm:p-5 text-left transition-colors hover:border-[#FF5018]/60 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF5018]/35 bg-[#FF5018]/12",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-5 w-5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-display text-base font-semibold text-foreground",
																children: "NayaPay transfer"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "rounded-full border border-[#FF5018]/35 bg-[#FF5018]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff7c52]",
																children: "Fastest · No surcharge"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "mt-1 text-xs leading-relaxed text-muted-foreground",
															children: [
																"Send PKR ",
																total.toLocaleString(),
																" to NayaPay (Ibtsam Anser · 0349 9876739) from NayaPay or any Raast/bank app, then share receipt on WhatsApp."
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
														className: "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5018]",
														"aria-hidden": "true"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setStep("card"),
												className: "group flex w-full items-start gap-4 rounded-2xl border border-border bg-background/55 p-4 sm:p-5 text-left transition-colors hover:border-primary/60 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-primary",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
															className: "h-5 w-5",
															"aria-hidden": "true"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-display text-base font-semibold text-foreground",
																	children: "Debit / Credit card"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground",
																	children: "Instant · + PKR 300 fee"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "mt-1 text-xs leading-relaxed text-muted-foreground",
																children: [
																	"Accepted banks only: SadaPay, NayaPay, and Standard Chartered. Total via card: PKR ",
																	cardTotal.toLocaleString(),
																	" (incl. PKR 300 fee)."
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "mt-2.5 flex flex-wrap gap-1.5",
																children: [
																	{
																		id: "sadapay",
																		label: "SadaPay",
																		Icon: SadaPayIcon
																	},
																	{
																		id: "nayapay",
																		label: "NayaPay",
																		Icon: NayaPayIcon
																	},
																	{
																		id: "sc",
																		label: "Standard Chartered",
																		Icon: StandardCharteredIcon
																	}
																].map(({ id, label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), label]
																}, id))
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
														className: "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary",
														"aria-hidden": "true"
													})
												]
											})]
										})
									]
								}),
								step === "nayapay" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												variant: "ghost",
												size: "sm",
												className: "-ml-2 h-9 text-xs text-muted-foreground hover:text-foreground",
												onClick: () => setStep("payment"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												}), "Change payment method"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 rounded-full border border-[#FF5018]/35 bg-[#FF5018]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff7c52]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" }), "NayaPay"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											ref: stepHeadingRef,
											tabIndex: -1,
											className: "font-display text-xl font-semibold outline-none",
											children: "3. Transfer via NayaPay"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: "Tap any row below to copy the exact NayaPay details, send the transfer via NayaPay or Raast, then confirm on WhatsApp."
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background/55",
											children: [
												{
													id: "np-title",
													label: "Account name",
													value: "Ibtsam Anser",
													copyVal: "Ibtsam Anser",
													mono: false
												},
												{
													id: "np-num",
													label: "NayaPay account",
													value: "0349 9876739",
													copyVal: "03499876739",
													mono: true
												},
												{
													id: "np-amount",
													label: "Amount to send",
													value: `PKR ${total.toLocaleString()}`,
													copyVal: String(total),
													mono: true
												}
											].map((row) => {
												const copied = copiedId === row.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => copyField(row.id, row.copyVal, row.label),
													"aria-label": `Copy ${row.label}: ${row.value}`,
													className: "group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
															children: row.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `mt-0.5 text-sm sm:text-base font-semibold tabular-nums ${row.mono ? "font-mono" : ""}`,
															children: row.value
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														className: `inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${copied ? "border-success/50 bg-success/10 text-success" : "border-border bg-card text-muted-foreground group-hover:text-foreground"}`,
														children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), "Copied"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), "Copy"] })
													})]
												}, row.id);
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "np-tid",
											className: "text-xs font-medium",
											children: "Transaction ID / Reference (optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "np-tid",
											value: nayapayTxId,
											onChange: (e) => setNayapayTxId(e.target.value),
											placeholder: "e.g. 2918475610 (included automatically in WhatsApp message)",
											className: "mt-1.5 h-11 bg-background/60 font-mono"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border bg-background/40 p-4 text-xs leading-relaxed text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "Activation guarantee:"
												}),
												" Once you send your receipt on WhatsApp, our team activates your",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground",
													children: plan.name
												}),
												" plan and emails your one-time portal access code to",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-foreground",
													children: email
												}),
												" within minutes."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: supportWaLink(nayapayWaMessage),
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
													className: "h-4 w-4",
													"aria-hidden": "true"
												}),
												"I have paid PKR",
												" ",
												total.toLocaleString(),
												" — Send proof on WhatsApp"
											]
										})
									]
								}),
								step === "card" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: startCardPay,
									noValidate: true,
									className: "space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												variant: "ghost",
												size: "sm",
												className: "-ml-2 h-9 text-xs text-muted-foreground hover:text-foreground",
												onClick: () => setStep("payment"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												}), "Change payment method"]
											}), brand === "nayapay" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 rounded-full border border-[#FF5018]/35 bg-[#FF5018]/12 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#ff7c52]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" }), "NayaPay"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											ref: stepHeadingRef,
											tabIndex: -1,
											className: "font-display text-xl font-semibold outline-none",
											children: "3. Enter card details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												"Supported banks only: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "SadaPay"
												}),
												",",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "NayaPay"
												}),
												", and",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "Standard Chartered"
												}),
												". Other bank cards will be declined without charging."
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-border bg-gradient-surface p-4 sm:p-5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
														children: "Card preview"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary",
														children: brand === "nayapay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[#ff7c52]",
															children: "NayaPay"
														})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SadaPayIcon, { className: "h-3.5 w-3.5" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardCharteredIcon, { className: "h-3.5 w-3.5" })
														] })
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-4 font-mono text-lg sm:text-xl tracking-widest tabular-nums text-foreground",
													children: cardNumber || "•••• •••• •••• ••••"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-4 flex items-center justify-between text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 truncate pr-4",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[10px] uppercase tracking-wider text-muted-foreground",
															children: "Cardholder"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "mt-0.5 truncate font-medium text-foreground",
															children: cardName.trim() || fullName.trim() || "FULL NAME"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "shrink-0 text-right",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[10px] uppercase tracking-wider text-muted-foreground",
															children: "Expires"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "mt-0.5 font-mono font-medium tabular-nums text-foreground",
															children: cardExp || "MM/YY"
														})]
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "cc-number",
														className: "text-xs font-medium",
														children: "Card number *"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "cc-number",
														name: "cardnumber",
														ref: cardNumberRef,
														className: "mt-1.5 h-11 bg-background/60 font-mono tracking-wider tabular-nums",
														inputMode: "numeric",
														autoComplete: "cc-number",
														placeholder: "XXXX XXXX XXXX XXXX",
														value: cardNumber,
														onChange: (e) => {
															setCardNumber(formatCardNumber(e.target.value));
															if (cardErrors.cardNumber) setCardErrors((p) => ({
																...p,
																cardNumber: void 0
															}));
														},
														"aria-invalid": Boolean(cardErrors.cardNumber),
														"aria-describedby": cardErrors.cardNumber ? "cc-number-err" : void 0
													}),
													cardErrors.cardNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														id: "cc-number-err",
														className: "mt-1.5 text-xs text-destructive",
														children: cardErrors.cardNumber
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "cc-name",
														className: "text-xs font-medium",
														children: "Name on card"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "cc-name",
														name: "ccname",
														ref: cardNameRef,
														className: "mt-1.5 h-11 bg-background/60",
														autoComplete: "cc-name",
														placeholder: "Ali Khan",
														value: cardName,
														onChange: (e) => {
															setCardName(e.target.value);
															if (cardErrors.cardName) setCardErrors((p) => ({
																...p,
																cardName: void 0
															}));
														},
														"aria-invalid": Boolean(cardErrors.cardName),
														"aria-describedby": cardErrors.cardName ? "cc-name-err" : void 0
													}),
													cardErrors.cardName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														id: "cc-name-err",
														className: "mt-1.5 text-xs text-destructive",
														children: cardErrors.cardName
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "cc-exp",
															className: "text-xs font-medium",
															children: "Expiry (MM/YY) *"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "cc-exp",
															name: "exp-date",
															ref: cardExpRef,
															className: "mt-1.5 h-11 bg-background/60 font-mono tabular-nums",
															placeholder: "MM/YY",
															inputMode: "numeric",
															autoComplete: "cc-exp",
															value: cardExp,
															onChange: (e) => {
																setCardExp(formatExp(e.target.value));
																if (cardErrors.cardExp) setCardErrors((p) => ({
																	...p,
																	cardExp: void 0
																}));
															},
															"aria-invalid": Boolean(cardErrors.cardExp),
															"aria-describedby": cardErrors.cardExp ? "cc-exp-err" : void 0
														}),
														cardErrors.cardExp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															id: "cc-exp-err",
															className: "mt-1.5 text-xs text-destructive",
															children: cardErrors.cardExp
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															htmlFor: "cc-cvc",
															className: "text-xs font-medium",
															children: "Security code (CVC) *"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "relative mt-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																id: "cc-cvc",
																name: "cvc",
																ref: cardCvcRef,
																type: showCvc ? "text" : "password",
																className: "h-11 bg-background/60 pr-10 font-mono tabular-nums",
																placeholder: "•••",
																inputMode: "numeric",
																autoComplete: "cc-csc",
																maxLength: 4,
																value: cardCvc,
																onChange: (e) => {
																	setCardCvc(onlyDigits(e.target.value).slice(0, 4));
																	if (cardErrors.cardCvc) setCardErrors((p) => ({
																		...p,
																		cardCvc: void 0
																	}));
																},
																"aria-invalid": Boolean(cardErrors.cardCvc),
																"aria-describedby": cardErrors.cardCvc ? "cc-cvc-err" : void 0
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setShowCvc((s) => !s),
																"aria-label": showCvc ? "Hide security code" : "Show security code",
																className: "absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer",
																children: showCvc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
															})]
														}),
														cardErrors.cardCvc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															id: "cc-cvc-err",
															className: "mt-1.5 text-xs text-destructive",
															children: cardErrors.cardCvc
														})
													] })]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2.5 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "submit",
												disabled: submittingPayment,
												className: "h-12 w-full bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
														className: "h-4 w-4",
														"aria-hidden": "true"
													}),
													"Pay PKR ",
													total.toLocaleString()
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-center text-[11px] text-muted-foreground",
												children: "Billed in PKR · You will see immediate confirmation before any activation completes."
											})]
										})
									]
								}),
								step === "processing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "status",
									"aria-live": "polite",
									className: "flex flex-col items-center justify-center gap-4 py-16 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-7 w-7 animate-spin text-primary",
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										ref: stepHeadingRef,
										tabIndex: -1,
										className: "font-display text-xl font-semibold outline-none tabular-nums",
										children: [
											"Authorizing PKR ",
											total.toLocaleString(),
											"…"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-sm text-muted-foreground",
										children: "Verifying with your card issuer. Keep this tab open."
									})] })]
								}),
								step === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-6 py-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center text-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex h-14 w-14 items-center justify-center rounded-full border border-success/40 bg-success/15 text-success",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "h-8 w-8",
														"aria-hidden": "true"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													ref: stepHeadingRef,
													tabIndex: -1,
													className: "mt-4 font-display text-2xl font-semibold outline-none",
													children: "Payment confirmed"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1.5 text-sm text-muted-foreground",
													children: [
														"Your ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-foreground",
															children: plan.name
														}),
														" subscription has been paid via NayaPay."
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-border bg-background/55 p-4 sm:p-5 space-y-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 border-b border-border pb-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
													children: "Order reference"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
														className: "font-mono text-sm font-semibold text-primary",
														children: orderRef
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														variant: "ghost",
														size: "icon",
														className: "h-8 w-8",
														"aria-label": "Copy order reference",
														onClick: () => copyField("order-ref", orderRef, "Order reference"),
														children: copiedId === "order-ref" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-success" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-2 text-xs sm:grid-cols-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground",
														children: "Charged total"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-0.5 font-mono text-sm font-semibold tabular-nums text-foreground",
														children: ["PKR ", total.toLocaleString()]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground",
														children: "Payment method"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-0.5 inline-flex items-center gap-1.5 font-medium text-foreground",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"NayaPay card (•••• ",
															onlyDigits(cardNumber).slice(-4) || "8596",
															")"
														] })]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground",
														children: "Receipt & activation email"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-0.5 truncate font-mono text-foreground",
														children: email
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-muted-foreground",
														children: "Domain"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-0.5 truncate font-mono text-foreground",
														children: website.trim() || "To be linked in portal"
													})] })
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border bg-background/40 p-4 space-y-2 text-xs text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-foreground",
												children: "What happens next"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
												className: "list-decimal space-y-1 pl-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
														"Your one-time portal activation code is dispatched to ",
														email,
														"."
													] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Portal Sign In, select Activate Account, and set your password." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Our team connects your domain and SSL certificate." })
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2.5 sm:flex-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												className: "h-11 flex-1 bg-gradient-brand font-semibold text-primary-foreground shadow-glow",
												onClick: () => navigate({ to: "/auth" }),
												children: ["Go to portal sign in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
													className: "h-4 w-4",
													"aria-hidden": "true"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												className: "h-11",
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: supportWaLink(`Hi ISS VisionHub — I completed payment (${orderRef}) for ${plan.name} (${email}).`),
													target: "_blank",
													rel: "noopener noreferrer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
														className: "h-4 w-4 text-[#25D366]",
														"aria-hidden": "true"
													}), "WhatsApp team"]
												})
											})]
										})
									]
								}),
								step === "declined" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5 py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											role: "alert",
											className: "flex items-start gap-3 rounded-2xl border border-destructive/45 bg-destructive/10 p-4 sm:p-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
												className: "mt-0.5 h-5 w-5 shrink-0 text-destructive",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												ref: stepHeadingRef,
												tabIndex: -1,
												className: "font-display text-base font-semibold text-destructive outline-none",
												children: "Payment not taken — card declined"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-sm leading-relaxed text-destructive/90",
												children: [
													"No charge was made to your card. Our card gateway supports",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SadaPay" }),
													", ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NayaPay" }),
													", and",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Standard Chartered" }),
													" cards only."
												]
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border bg-background/45 p-4 text-sm text-muted-foreground",
											children: [
												"Your order details for",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: plan.name
												}),
												" (",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-foreground",
													children: email
												}),
												") are saved. Switch to NayaPay manual transfer for fastest activation or retry with a supported card."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2.5 sm:flex-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												className: "h-11 flex-1 bg-gradient-brand font-semibold text-primary-foreground shadow-glow hover:opacity-95",
												onClick: () => setStep("nayapay"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex h-5 w-5 items-center justify-center rounded-full bg-white p-0.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3.5 w-3.5" })
												}), "Pay via NayaPay instead"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												className: "h-11 flex-1",
												onClick: () => {
													setCardNumber("");
													setCardExp("");
													setCardCvc("");
													setCardErrors({});
													setStep("card");
													window.setTimeout(() => cardNumberRef.current?.focus(), 0);
												},
												children: "Try a supported card"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: supportWaLink(`Hi ISS VisionHub — card payment declined for ${plan.name}. I'd like to pay manually. Name: ${fullName}. Email: ${email}. Amount: PKR ${total.toLocaleString()}.`),
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
													className: "h-3.5 w-3.5 text-[#25D366]",
													"aria-hidden": "true"
												}), "Or pay via Bank / JazzCash on WhatsApp"]
											})
										})
									]
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "space-y-4 lg:sticky lg:top-24",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								className: "hidden border-border bg-card p-5 sm:p-6 shadow-card lg:block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderSummaryContent, {
									plan,
									plans: availablePlans,
									tax,
									total,
									onPlanChange: handlePlanChange,
									locked: step === "processing" || step === "success"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border-border bg-card/70 p-4 text-xs text-muted-foreground space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 font-medium text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
											className: "h-4 w-4 text-primary",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ISS VisionHub · Managed Hosting" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "leading-relaxed",
										children: [
											"Need help before paying? Reach us on WhatsApp (",
											CONTACT.whatsappNumber,
											") or",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: mailtoLink("Checkout question"),
												className: "text-primary hover:underline",
												children: CONTACT.email
											}),
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 pt-1 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: supportWaLink(`Hi ISS VisionHub, I have a question during checkout for ${plan.name}.`),
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {
												className: "h-3.5 w-3.5 text-[#25D366]",
												"aria-hidden": "true"
											}), "WhatsApp"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: mailtoLink(`Checkout help — ${plan.name}`),
											className: "inline-flex items-center gap-1 font-medium hover:text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), "Email support"]
										})]
									})
								]
							})]
						})]
					})
				]
			})
		]
	});
}
function OrderSummaryContent({ plan, plans, tax, total, onPlanChange, locked }) {
	const isCustom = plan.priceMonthly <= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: "Order summary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary",
				children: plan.currency
			})]
		}),
		!locked && plans.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "summary-plan-select",
				className: "text-[11px] text-muted-foreground",
				children: "Selected plan"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: plan.slug,
				onValueChange: onPlanChange,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					id: "summary-plan-select",
					className: "mt-1 h-10 bg-background/60 text-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectValue, { children: [
						plan.name,
						" — ",
						plan.priceLabel,
						plan.cadence
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
					value: p.slug,
					children: [
						p.name,
						" — ",
						p.priceLabel,
						p.cadence,
						p.highlight || p.slug === "email-notifications" ? " · Best plan" : ""
					]
				}, p.slug)) })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-lg font-semibold text-foreground",
					children: plan.name
				}), (plan.highlight || plan.slug === "email-notifications") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-gradient-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground",
					children: "Best plan"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-xs text-muted-foreground",
				children: plan.tagline
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 space-y-2 text-xs text-muted-foreground",
			children: plan.features.slice(0, 6).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-primary",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f })]
			}, f))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 space-y-2 border-t border-border pt-4 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "Plan subtotal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono tabular-nums",
						children: !isCustom ? `PKR ${plan.priceMonthly.toLocaleString()}` : "Custom quote"
					})]
				}),
				!isCustom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: tax > 0 ? "Card processing fee" : "Tax (0%)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono tabular-nums",
						children: ["PKR ", tax.toLocaleString()]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2 border-t border-border pt-2.5 font-semibold text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total due today" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-base tabular-nums text-primary",
						children: !isCustom ? `PKR ${total.toLocaleString()}` : "Custom"
					})]
				}),
				!isCustom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-muted-foreground",
					children: [
						"Renews monthly: PKR ",
						plan.priceMonthly.toLocaleString(),
						" via NayaPay (0% tax) · PKR ",
						(plan.priceMonthly + 300).toLocaleString(),
						" via card. Cancel anytime."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5 pt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SadaPayIcon, { className: "h-3 w-3" }), " SadaPay"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NayaPayIcon, { className: "h-3 w-3" }), " NayaPay"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandardCharteredIcon, { className: "h-3 w-3" }), " Standard Chartered"]
						})
					]
				})
			]
		})
	] });
}
export { CheckoutPage as component };
