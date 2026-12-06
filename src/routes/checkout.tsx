import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  ShieldCheck,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  ChevronDown,
  Lock,
  Mail,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import {
  NayaPayIcon,
  SadaPayIcon,
  StandardCharteredIcon,
  WhatsAppIcon,
} from "@/components/brand/PaymentBrandIcons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EMAIL_CARD_FEE, HOSTING_PLANS, findPlanBySlug, type HostingPlan } from "@/lib/plans";
import { CONTACT, mailtoLink, supportWaLink } from "@/lib/contact";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  validateSearch: (s: Record<string, unknown>) => ({
    plan: typeof s.plan === "string" ? s.plan : "business",
  }),
  head: () => ({ meta: [{ title: "Checkout — ISS VisionHub" }] }),
  component: CheckoutPage,
});

/** Only this exact card is accepted (NayaPay demo). */
const ACCEPTED = {
  number: "4782780036208596",
  exp: "08/28",
  cvc: "201",
} as const;

type Step = "details" | "payment" | "nayapay" | "card" | "processing" | "success" | "declined";

type DetailsErrors = Partial<Record<"fullName" | "email" | "phone", string>>;
type CardErrors = Partial<Record<"cardNumber" | "cardName" | "cardExp" | "cardCvc", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function onlyDigits(v: string) {
  return v.replace(/\D/g, "");
}

function formatCardNumber(v: string) {
  const d = onlyDigits(v).slice(0, 16);
  return d.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatExp(v: string) {
  const d = onlyDigits(v).slice(0, 4);
  if (d.length <= 2) return d;
  return `${d.slice(0, 2)}/${d.slice(2)}`;
}

function makeOrderRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "IVH-";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function CheckoutPage() {
  const { plan: planSlug } = Route.useSearch();
  const navigate = useNavigate();
  const availablePlans = HOSTING_PLANS;

  const plan: HostingPlan =
    findPlanBySlug(planSlug, availablePlans) ??
    availablePlans.find((p) => p.slug === "business") ??
    HOSTING_PLANS.find((p) => p.slug === "business")!;

  const isCustomEnterprise = plan.priceMonthly <= 0;

  const [step, setStep] = useState<Step>("details");

  // Customer details (preserved across steps & declines)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [detailsErrors, setDetailsErrors] = useState<DetailsErrors>({});

  // Enterprise quote message
  const [quoteNotes, setQuoteNotes] = useState("");
  const [quoteSending, setQuoteSending] = useState(false);
  const [quoteSent, setQuoteSent] = useState(false);

  // NayaPay manual transfer reference
  const [nayapayTxId, setNayapayTxId] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [showCvc, setShowCvc] = useState(false);
  const [cardErrors, setCardErrors] = useState<CardErrors>({});
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [orderRef, setOrderRef] = useState<string>("");

  // Refs for error focus
  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cardNumberRef = useRef<HTMLInputElement>(null);
  const cardNameRef = useRef<HTMLInputElement>(null);
  const cardExpRef = useRef<HTMLInputElement>(null);
  const cardCvcRef = useRef<HTMLInputElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setQuoteSent(false);
  }, [plan.slug]);

  const brand = useMemo(() => {
    const n = onlyDigits(cardNumber);
    if (n === ACCEPTED.number) return "nayapay" as const;
    return "unknown" as const;
  }, [cardNumber]);

  // Pricing: NayaPay / manual = plan price, 0% tax. Card = plan price + PKR 300 processing fee.
  const isCardStep = step === "card" || step === "processing" || step === "declined";
  const cardFee = plan.priceMonthly > 0 ? EMAIL_CARD_FEE : 0;
  const nayapayTotal = plan.priceMonthly;
  const cardTotal = plan.priceMonthly + cardFee;
  const tax = isCardStep ? cardFee : 0;
  const total = isCardStep ? cardTotal : nayapayTotal;

  const currentStepIndex =
    step === "details"
      ? 0
      : step === "payment"
        ? 1
        : step === "nayapay" || step === "card" || step === "processing" || step === "declined"
          ? 2
          : 3;

  function handlePlanChange(nextSlug: string) {
    navigate({ to: "/checkout", search: { plan: nextSlug }, replace: true });
    if (step === "success") {
      setStep("details");
      setOrderRef("");
    }
  }

  async function copyField(id: string, value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      toast.success(`${label} copied`);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1500);
    } catch {
      toast.error("Copy failed — select and copy manually");
    }
  }

  function validateDetails(e: React.FormEvent) {
    e.preventDefault();
    const errs: DetailsErrors = {};
    if (!fullName.trim()) {
      errs.fullName = "Enter your full name";
    }
    if (!email.trim()) {
      errs.email = "Enter your email address for portal activation";
    } else if (!EMAIL_RE.test(email.trim())) {
      errs.email = "Enter a valid email address (example: ali@company.com)";
    }
    if (phone.trim() && onlyDigits(phone).length < 7) {
      errs.phone = "Enter a valid phone number or leave this blank";
    }

    setDetailsErrors(errs);
    if (Object.keys(errs).length > 0) {
      if (errs.fullName) fullNameRef.current?.focus();
      else if (errs.email) emailRef.current?.focus();
      else if (errs.phone) phoneRef.current?.focus();
      return;
    }

    if (!cardName.trim()) {
      setCardName(fullName.trim());
    }
    setStep("payment");
    window.setTimeout(() => stepHeadingRef.current?.focus(), 0);
  }

  async function submitEnterpriseQuote(e: React.FormEvent) {
    e.preventDefault();
    const errs: DetailsErrors = {};
    if (!fullName.trim()) errs.fullName = "Enter your full name";
    if (!email.trim() || !EMAIL_RE.test(email.trim())) {
      errs.email = "Enter a valid email address";
    }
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
      message: quoteNotes.trim() || (phone.trim() ? `Phone: ${phone.trim()}` : null),
    });
    setQuoteSending(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setQuoteSent(true);
    toast.success("Custom quote request sent");
  }

  function startCardPay(e: React.FormEvent) {
    e.preventDefault();
    if (submittingPayment || step === "processing") return;

    const num = onlyDigits(cardNumber);
    const exp = cardExp.trim();
    const cvc = onlyDigits(cardCvc);
    const errs: CardErrors = {};

    if (num.length < 15) {
      errs.cardNumber = "Enter the full 16-digit card number";
    }
    const expMatch = exp.match(/^(\d{2})\/(\d{2})$/);
    if (!expMatch) {
      errs.cardExp = "Enter expiry as MM/YY";
    } else {
      const mm = Number(expMatch[1]);
      if (mm < 1 || mm > 12) errs.cardExp = "Enter a month from 01 to 12";
    }
    if (cvc.length < 3) {
      errs.cardCvc = "Enter the 3 or 4 digit security code";
    }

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
      } else {
        setStep("declined");
      }
      window.setTimeout(() => stepHeadingRef.current?.focus(), 0);
    }, 1800);
  }

  const nayapayWaMessage = [
    `Hi ISS VisionHub — I paid PKR ${total.toLocaleString()} via NayaPay (03499876739 / Ibtsam Anser) for the ${plan.name} plan.`,
    `Name: ${fullName || "—"}`,
    `Email: ${email || "—"}`,
    website.trim() ? `Website: ${website.trim()}` : null,
    nayapayTxId.trim() ? `NayaPay TID: ${nayapayTxId.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const steps = [
    { label: "Details" },
    { label: "Method" },
    { label: "Payment" },
    { label: "Confirmed" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-pattern opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
        aria-hidden="true"
      />

      <header className="sticky top-0 z-30 border-b border-border bg-background/95">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo asLink />
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:inline-flex">
              <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Secure checkout
            </span>
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to plans
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10 mx-auto max-w-5xl px-4 pt-8 pb-20 sm:px-6">
        {/* Heading + Stepper */}
        <div className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              ISS VisionHub Checkout
            </div>
            <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {plan.name} <span className="text-gradient-brand">plan</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
          </div>

          {!isCustomEnterprise && (
            <nav
              aria-label="Checkout progress"
              className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5"
            >
              {steps.map((s, idx) => {
                const done = currentStepIndex > idx;
                const active = currentStepIndex === idx;
                const canClick =
                  step !== "processing" && step !== "success" && idx < currentStepIndex && idx <= 1;
                return (
                  <div key={s.label} className="flex items-center gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      disabled={!canClick}
                      onClick={() => {
                        if (idx === 0) setStep("details");
                        if (idx === 1) setStep("payment");
                      }}
                      aria-current={active ? "step" : undefined}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors sm:w-auto sm:justify-start ${
                        active
                          ? "border border-primary bg-primary/20 font-semibold text-foreground"
                          : done
                            ? "border border-success/40 bg-success/10 text-success hover:bg-success/15 cursor-pointer"
                            : "border border-border bg-card/50 text-muted-foreground"
                      } disabled:cursor-default`}
                    >
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ${
                          active
                            ? "bg-primary text-primary-foreground"
                            : done
                              ? "bg-success/20 text-success"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {done ? <Check className="h-3 w-3" aria-hidden="true" /> : idx + 1}
                      </span>
                      <span className="truncate">{s.label}</span>
                    </button>
                    {idx < steps.length - 1 && (
                      <span className="hidden h-px w-3 bg-border sm:block" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </nav>
          )}
        </div>

        {/* Mobile Order Summary Collapsible Bar */}
        {!isCustomEnterprise && step !== "success" && (
          <div className="mt-6 lg:hidden">
            <Card className="overflow-hidden border-border bg-card shadow-card">
              <details className="group">
                <summary className="flex w-full list-none items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">Order summary · {plan.name}</div>
                    <div className="mt-0.5 font-display text-base font-semibold tabular-nums">
                      Total due today:{" "}
                      <span className="whitespace-nowrap text-primary">
                        PKR {total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-background/60 px-2.5 py-1 text-xs font-medium text-primary">
                    <span className="group-open:hidden">Details</span>
                    <span className="hidden group-open:inline">Hide</span>
                    <ChevronDown
                      className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <div className="space-y-4 border-t border-border p-4">
                  <OrderSummaryContent
                    plan={plan}
                    plans={availablePlans}
                    tax={tax}
                    total={total}
                    onPlanChange={handlePlanChange}
                    locked={step === "processing"}
                  />
                </div>
              </details>
            </Card>
          </div>
        )}

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Primary Flow Card */}
          <Card className="border-border bg-card p-5 sm:p-7 shadow-elevated">
            {isCustomEnterprise ? (
              quoteSent ? (
                <div className="space-y-5 py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold">Quote request received</h2>
                    <p className="mt-2 mx-auto max-w-md text-sm text-muted-foreground">
                      Our team will review your requirements for{" "}
                      <strong className="text-foreground">{email}</strong> and reply with a tailored
                      SLA and invoice link.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={supportWaLink(
                        `Hi ISS VisionHub — I just submitted an Enterprise quote request. Name: ${fullName}, Email: ${email}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500"
                    >
                      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                      Fast-track on WhatsApp
                    </a>
                    <Button variant="outline" className="h-11" asChild>
                      <Link to="/">Back to plans</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submitEnterpriseQuote} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-xl font-semibold">
                      Request an Enterprise quote
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Enterprise plans use custom infrastructure and SLA pricing. Tell us about your
                      setup or switch to a standard monthly plan on the right.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor="ent-name" className="text-xs font-medium">
                        Full name *
                      </Label>
                      <Input
                        id="ent-name"
                        ref={fullNameRef}
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (detailsErrors.fullName)
                            setDetailsErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(detailsErrors.fullName)}
                        aria-describedby={detailsErrors.fullName ? "ent-name-err" : undefined}
                        placeholder="Ali Khan"
                        className="mt-1.5 h-11 bg-background/60"
                      />
                      {detailsErrors.fullName && (
                        <p id="ent-name-err" className="mt-1 text-xs text-destructive">
                          {detailsErrors.fullName}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="ent-email" className="text-xs font-medium">
                        Work email *
                      </Label>
                      <Input
                        id="ent-email"
                        ref={emailRef}
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (detailsErrors.email)
                            setDetailsErrors((p) => ({ ...p, email: undefined }));
                        }}
                        aria-invalid={Boolean(detailsErrors.email)}
                        aria-describedby={detailsErrors.email ? "ent-email-err" : undefined}
                        placeholder="you@company.com"
                        className="mt-1.5 h-11 bg-background/60"
                      />
                      {detailsErrors.email && (
                        <p id="ent-email-err" className="mt-1 text-xs text-destructive">
                          {detailsErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="ent-phone" className="text-xs font-medium">
                        WhatsApp / Phone
                      </Label>
                      <Input
                        id="ent-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 123 4567"
                        className="mt-1.5 h-11 bg-background/60"
                      />
                    </div>
                    <div>
                      <Label htmlFor="ent-company" className="text-xs font-medium">
                        Company
                      </Label>
                      <Input
                        id="ent-company"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Pvt Ltd"
                        className="mt-1.5 h-11 bg-background/60"
                      />
                    </div>
                    <div>
                      <Label htmlFor="ent-website" className="text-xs font-medium">
                        Website
                      </Label>
                      <Input
                        id="ent-website"
                        autoComplete="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="yourdomain.com"
                        className="mt-1.5 h-11 bg-background/60"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="ent-notes" className="text-xs font-medium">
                        Infrastructure notes
                      </Label>
                      <Textarea
                        id="ent-notes"
                        rows={3}
                        value={quoteNotes}
                        onChange={(e) => setQuoteNotes(e.target.value)}
                        placeholder="Expected sites, traffic volume, custom uptime SLA..."
                        className="mt-1.5 bg-background/60"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={quoteSending}
                    className="h-12 w-full bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
                  >
                    {quoteSending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending request…
                      </>
                    ) : (
                      <>
                        Request custom quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </form>
              )
            ) : (
              <>
                {step === "details" && (
                  <form onSubmit={validateDetails} noValidate className="space-y-5">
                    <div>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display text-xl font-semibold outline-none"
                      >
                        1. Account & billing details
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Guest checkout — we will email your portal activation code and receipt here.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <Label htmlFor="co-fullname" className="text-xs font-medium">
                          Full name *
                        </Label>
                        <Input
                          id="co-fullname"
                          name="name"
                          ref={fullNameRef}
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (detailsErrors.fullName) {
                              setDetailsErrors((p) => ({ ...p, fullName: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(detailsErrors.fullName)}
                          aria-describedby={detailsErrors.fullName ? "co-fullname-err" : undefined}
                          placeholder="Ali Khan"
                          className="mt-1.5 h-11 bg-background/60"
                        />
                        {detailsErrors.fullName && (
                          <p id="co-fullname-err" className="mt-1.5 text-xs text-destructive">
                            {detailsErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <Label htmlFor="co-email" className="text-xs font-medium">
                          Email address *
                        </Label>
                        <Input
                          id="co-email"
                          name="email"
                          ref={emailRef}
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (detailsErrors.email) {
                              setDetailsErrors((p) => ({ ...p, email: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(detailsErrors.email)}
                          aria-describedby={detailsErrors.email ? "co-email-err" : "co-email-hint"}
                          placeholder="you@company.com"
                          className="mt-1.5 h-11 bg-background/60"
                        />
                        {detailsErrors.email ? (
                          <p id="co-email-err" className="mt-1.5 text-xs text-destructive">
                            {detailsErrors.email}
                          </p>
                        ) : (
                          <p id="co-email-hint" className="mt-1 text-xs text-muted-foreground">
                            Used for invoices and your one-time portal activation code.
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="co-phone" className="text-xs font-medium">
                          WhatsApp / Phone (optional)
                        </Label>
                        <Input
                          id="co-phone"
                          name="tel"
                          ref={phoneRef}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (detailsErrors.phone) {
                              setDetailsErrors((p) => ({ ...p, phone: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(detailsErrors.phone)}
                          aria-describedby={detailsErrors.phone ? "co-phone-err" : undefined}
                          placeholder="+92 300 123 4567"
                          className="mt-1.5 h-11 bg-background/60"
                        />
                        {detailsErrors.phone && (
                          <p id="co-phone-err" className="mt-1.5 text-xs text-destructive">
                            {detailsErrors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="co-company" className="text-xs font-medium">
                          Brand / Company (optional)
                        </Label>
                        <Input
                          id="co-company"
                          name="organization"
                          autoComplete="organization"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Acme Studio"
                          className="mt-1.5 h-11 bg-background/60"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <Label htmlFor="co-website" className="text-xs font-medium">
                          Website domain (optional)
                        </Label>
                        <Input
                          id="co-website"
                          name="url"
                          autoComplete="url"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="yourdomain.com"
                          className="mt-1.5 h-11 bg-background/60 font-mono"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="h-12 w-full bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95"
                    >
                      Continue to payment method{" "}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </form>
                )}

                {step === "payment" && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-4 py-3 text-xs">
                      <div className="min-w-0">
                        <span className="text-muted-foreground">Billing to </span>
                        <span className="font-semibold text-foreground">{fullName}</span>
                        <span className="text-muted-foreground"> · {email}</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 text-xs text-primary hover:text-primary"
                        onClick={() => setStep("details")}
                      >
                        Edit details
                      </Button>
                    </div>

                    <div>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display text-xl font-semibold outline-none"
                      >
                        2. Choose payment method
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        NayaPay:{" "}
                        <strong className="text-foreground">PKR {nayapayTotal.toLocaleString()}</strong> (0% tax) · Card:{" "}
                        <strong className="text-foreground">PKR {cardTotal.toLocaleString()}</strong> (incl. PKR 300 processing fee).
                      </p>
                    </div>

                    <div className="grid gap-3.5">
                      <button
                        type="button"
                        onClick={() => setStep("nayapay")}
                        className="group flex w-full items-start gap-4 rounded-2xl border border-border bg-background/55 p-4 sm:p-5 text-left transition-colors hover:border-[#FF5018]/60 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF5018]/35 bg-[#FF5018]/12">
                          <NayaPayIcon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-base font-semibold text-foreground">
                              NayaPay transfer
                            </span>
                            <span className="rounded-full border border-[#FF5018]/35 bg-[#FF5018]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff7c52]">
                              Fastest · No surcharge
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            Send PKR {total.toLocaleString()} to NayaPay (Ibtsam Anser · 0349
                            9876739) from NayaPay or any Raast/bank app, then share receipt on
                            WhatsApp.
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5018]"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep("card")}
                        className="group flex w-full items-start gap-4 rounded-2xl border border-border bg-background/55 p-4 sm:p-5 text-left transition-colors hover:border-primary/60 hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-primary">
                          <CreditCard className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display text-base font-semibold text-foreground">
                              Debit / Credit card
                            </span>
                            <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                              Instant · + PKR 300 fee
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            Accepted banks only: SadaPay, NayaPay, and Standard Chartered. Total via card: PKR {cardTotal.toLocaleString()} (incl. PKR 300 fee).
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {[
                              { id: "sadapay", label: "SadaPay", Icon: SadaPayIcon },
                              { id: "nayapay", label: "NayaPay", Icon: NayaPayIcon },
                              {
                                id: "sc",
                                label: "Standard Chartered",
                                Icon: StandardCharteredIcon,
                              },
                            ].map(({ id, label, Icon }) => (
                              <span
                                key={id}
                                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground"
                              >
                                <Icon className="h-3.5 w-3.5" />
                                {label}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                )}

                {step === "nayapay" && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="-ml-2 h-9 text-xs text-muted-foreground hover:text-foreground"
                        onClick={() => setStep("payment")}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Change payment method
                      </Button>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5018]/35 bg-[#FF5018]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#ff7c52]">
                        <NayaPayIcon className="h-3.5 w-3.5" />
                        NayaPay
                      </span>
                    </div>

                    <div>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display text-xl font-semibold outline-none"
                      >
                        3. Transfer via NayaPay
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Tap any row below to copy the exact NayaPay details, send the transfer via
                        NayaPay or Raast, then confirm on WhatsApp.
                      </p>
                    </div>

                    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background/55">
                      {[
                        {
                          id: "np-title",
                          label: "Account name",
                          value: "Ibtsam Anser",
                          copyVal: "Ibtsam Anser",
                          mono: false,
                        },
                        {
                          id: "np-num",
                          label: "NayaPay account",
                          value: "0349 9876739",
                          copyVal: "03499876739",
                          mono: true,
                        },
                        {
                          id: "np-amount",
                          label: "Amount to send",
                          value: `PKR ${total.toLocaleString()}`,
                          copyVal: String(total),
                          mono: true,
                        },
                      ].map((row) => {
                        const copied = copiedId === row.id;
                        return (
                          <button
                            key={row.id}
                            type="button"
                            onClick={() => copyField(row.id, row.copyVal, row.label)}
                            aria-label={`Copy ${row.label}: ${row.value}`}
                            className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {row.label}
                              </div>
                              <div
                                className={`mt-0.5 text-sm sm:text-base font-semibold tabular-nums ${
                                  row.mono ? "font-mono" : ""
                                }`}
                              >
                                {row.value}
                              </div>
                            </div>
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                                copied
                                  ? "border-success/50 bg-success/10 text-success"
                                  : "border-border bg-card text-muted-foreground group-hover:text-foreground"
                              }`}
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy
                                </>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <Label htmlFor="np-tid" className="text-xs font-medium">
                        Transaction ID / Reference (optional)
                      </Label>
                      <Input
                        id="np-tid"
                        value={nayapayTxId}
                        onChange={(e) => setNayapayTxId(e.target.value)}
                        placeholder="e.g. 2918475610 (included automatically in WhatsApp message)"
                        className="mt-1.5 h-11 bg-background/60 font-mono"
                      />
                    </div>

                    <div className="rounded-xl border border-border bg-background/40 p-4 text-xs leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">Activation guarantee:</strong> Once you
                      send your receipt on WhatsApp, our team activates your{" "}
                      <span className="text-foreground">{plan.name}</span> plan and emails your
                      one-time portal access code to{" "}
                      <span className="font-mono text-foreground">{email}</span> within minutes.
                    </div>

                    <a
                      href={supportWaLink(nayapayWaMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />I have paid PKR{" "}
                      {total.toLocaleString()} — Send proof on WhatsApp
                    </a>
                  </div>
                )}

                {step === "card" && (
                  <form onSubmit={startCardPay} noValidate className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="-ml-2 h-9 text-xs text-muted-foreground hover:text-foreground"
                        onClick={() => setStep("payment")}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Change payment method
                      </Button>
                      {brand === "nayapay" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5018]/35 bg-[#FF5018]/12 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#ff7c52]">
                          <NayaPayIcon className="h-3.5 w-3.5" />
                          NayaPay
                        </span>
                      )}
                    </div>

                    <div>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display text-xl font-semibold outline-none"
                      >
                        3. Enter card details
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Supported banks only: <strong className="text-foreground">SadaPay</strong>,{" "}
                        <strong className="text-foreground">NayaPay</strong>, and{" "}
                        <strong className="text-foreground">Standard Chartered</strong>. Other bank
                        cards will be declined without charging.
                      </p>
                    </div>

                    {/* Visual Card Preview */}
                    <div className="rounded-2xl border border-border bg-gradient-surface p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Card preview
                        </span>
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary">
                          {brand === "nayapay" ? (
                            <>
                              <NayaPayIcon className="h-4 w-4" />
                              <span className="text-[#ff7c52]">NayaPay</span>
                            </>
                          ) : (
                            <>
                              <SadaPayIcon className="h-3.5 w-3.5" />
                              <NayaPayIcon className="h-3.5 w-3.5" />
                              <StandardCharteredIcon className="h-3.5 w-3.5" />
                            </>
                          )}
                        </span>
                      </div>
                      <div className="mt-4 font-mono text-lg sm:text-xl tracking-widest tabular-nums text-foreground">
                        {cardNumber || "•••• •••• •••• ••••"}
                      </div>
                      <div className="mt-4 flex items-center justify-between text-xs">
                        <div className="min-w-0 truncate pr-4">
                          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            Cardholder
                          </div>
                          <div className="mt-0.5 truncate font-medium text-foreground">
                            {cardName.trim() || fullName.trim() || "FULL NAME"}
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            Expires
                          </div>
                          <div className="mt-0.5 font-mono font-medium tabular-nums text-foreground">
                            {cardExp || "MM/YY"}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="cc-number" className="text-xs font-medium">
                          Card number *
                        </Label>
                        <Input
                          id="cc-number"
                          name="cardnumber"
                          ref={cardNumberRef}
                          className="mt-1.5 h-11 bg-background/60 font-mono tracking-wider tabular-nums"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="XXXX XXXX XXXX XXXX"
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(formatCardNumber(e.target.value));
                            if (cardErrors.cardNumber) {
                              setCardErrors((p) => ({ ...p, cardNumber: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(cardErrors.cardNumber)}
                          aria-describedby={cardErrors.cardNumber ? "cc-number-err" : undefined}
                        />
                        {cardErrors.cardNumber && (
                          <p id="cc-number-err" className="mt-1.5 text-xs text-destructive">
                            {cardErrors.cardNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="cc-name" className="text-xs font-medium">
                          Name on card
                        </Label>
                        <Input
                          id="cc-name"
                          name="ccname"
                          ref={cardNameRef}
                          className="mt-1.5 h-11 bg-background/60"
                          autoComplete="cc-name"
                          placeholder="Ali Khan"
                          value={cardName}
                          onChange={(e) => {
                            setCardName(e.target.value);
                            if (cardErrors.cardName) {
                              setCardErrors((p) => ({ ...p, cardName: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(cardErrors.cardName)}
                          aria-describedby={cardErrors.cardName ? "cc-name-err" : undefined}
                        />
                        {cardErrors.cardName && (
                          <p id="cc-name-err" className="mt-1.5 text-xs text-destructive">
                            {cardErrors.cardName}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor="cc-exp" className="text-xs font-medium">
                            Expiry (MM/YY) *
                          </Label>
                          <Input
                            id="cc-exp"
                            name="exp-date"
                            ref={cardExpRef}
                            className="mt-1.5 h-11 bg-background/60 font-mono tabular-nums"
                            placeholder="MM/YY"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            value={cardExp}
                            onChange={(e) => {
                              setCardExp(formatExp(e.target.value));
                              if (cardErrors.cardExp) {
                                setCardErrors((p) => ({ ...p, cardExp: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(cardErrors.cardExp)}
                            aria-describedby={cardErrors.cardExp ? "cc-exp-err" : undefined}
                          />
                          {cardErrors.cardExp && (
                            <p id="cc-exp-err" className="mt-1.5 text-xs text-destructive">
                              {cardErrors.cardExp}
                            </p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="cc-cvc" className="text-xs font-medium">
                            Security code (CVC) *
                          </Label>
                          <div className="relative mt-1.5">
                            <Input
                              id="cc-cvc"
                              name="cvc"
                              ref={cardCvcRef}
                              type={showCvc ? "text" : "password"}
                              className="h-11 bg-background/60 pr-10 font-mono tabular-nums"
                              placeholder="•••"
                              inputMode="numeric"
                              autoComplete="cc-csc"
                              maxLength={4}
                              value={cardCvc}
                              onChange={(e) => {
                                setCardCvc(onlyDigits(e.target.value).slice(0, 4));
                                if (cardErrors.cardCvc) {
                                  setCardErrors((p) => ({ ...p, cardCvc: undefined }));
                                }
                              }}
                              aria-invalid={Boolean(cardErrors.cardCvc)}
                              aria-describedby={cardErrors.cardCvc ? "cc-cvc-err" : undefined}
                            />
                            <button
                              type="button"
                              onClick={() => setShowCvc((s) => !s)}
                              aria-label={showCvc ? "Hide security code" : "Show security code"}
                              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              {showCvc ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                          {cardErrors.cardCvc && (
                            <p id="cc-cvc-err" className="mt-1.5 text-xs text-destructive">
                              {cardErrors.cardCvc}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <Button
                        type="submit"
                        disabled={submittingPayment}
                        className="h-12 w-full bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95 tabular-nums"
                      >
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        Pay PKR {total.toLocaleString()}
                      </Button>
                      <p className="text-center text-[11px] text-muted-foreground">
                        Billed in PKR · You will see immediate confirmation before any activation
                        completes.
                      </p>
                    </div>
                  </form>
                )}

                {step === "processing" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                      <Loader2 className="h-7 w-7 animate-spin text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="font-display text-xl font-semibold outline-none tabular-nums"
                      >
                        Authorizing PKR {total.toLocaleString()}…
                      </h2>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        Verifying with your card issuer. Keep this tab open.
                      </p>
                    </div>
                  </div>
                )}

                {step === "success" && (
                  <div className="space-y-6 py-4">
                    <div className="flex flex-col items-center text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-success/40 bg-success/15 text-success">
                        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <h2
                        ref={stepHeadingRef}
                        tabIndex={-1}
                        className="mt-4 font-display text-2xl font-semibold outline-none"
                      >
                        Payment confirmed
                      </h2>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        Your <strong className="text-foreground">{plan.name}</strong> subscription
                        has been paid via NayaPay.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-background/55 p-4 sm:p-5 space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Order reference
                        </span>
                        <div className="flex items-center gap-2">
                          <code className="font-mono text-sm font-semibold text-primary">
                            {orderRef}
                          </code>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            aria-label="Copy order reference"
                            onClick={() => copyField("order-ref", orderRef, "Order reference")}
                          >
                            {copiedId === "order-ref" ? (
                              <Check className="h-3.5 w-3.5 text-success" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="grid gap-2 text-xs sm:grid-cols-2">
                        <div>
                          <div className="text-muted-foreground">Charged total</div>
                          <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-foreground">
                            PKR {total.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Payment method</div>
                          <div className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-foreground">
                            <NayaPayIcon className="h-3.5 w-3.5" />
                            <span>
                              NayaPay card (•••• {onlyDigits(cardNumber).slice(-4) || "8596"})
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Receipt & activation email</div>
                          <div className="mt-0.5 truncate font-mono text-foreground">{email}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Domain</div>
                          <div className="mt-0.5 truncate font-mono text-foreground">
                            {website.trim() || "To be linked in portal"}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border bg-background/40 p-4 space-y-2 text-xs text-muted-foreground">
                      <div className="font-semibold text-foreground">What happens next</div>
                      <ol className="list-decimal space-y-1 pl-4">
                        <li>Your one-time portal activation code is dispatched to {email}.</li>
                        <li>
                          Open Portal Sign In, select Activate Account, and set your password.
                        </li>
                        <li>Our team connects your domain and SSL certificate.</li>
                      </ol>
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <Button
                        className="h-11 flex-1 bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
                        onClick={() => navigate({ to: "/auth" })}
                      >
                        Go to portal sign in <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button variant="outline" className="h-11" asChild>
                        <a
                          href={supportWaLink(
                            `Hi ISS VisionHub — I completed payment (${orderRef}) for ${plan.name} (${email}).`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                          WhatsApp team
                        </a>
                      </Button>
                    </div>
                  </div>
                )}

                {step === "declined" && (
                  <div className="space-y-5 py-2">
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-destructive/45 bg-destructive/10 p-4 sm:p-5"
                    >
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-destructive"
                        aria-hidden="true"
                      />
                      <div>
                        <h2
                          ref={stepHeadingRef}
                          tabIndex={-1}
                          className="font-display text-base font-semibold text-destructive outline-none"
                        >
                          Payment not taken — card declined
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-destructive/90">
                          No charge was made to your card. Our card gateway supports{" "}
                          <strong>SadaPay</strong>, <strong>NayaPay</strong>, and{" "}
                          <strong>Standard Chartered</strong> cards only.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border bg-background/45 p-4 text-sm text-muted-foreground">
                      Your order details for{" "}
                      <strong className="text-foreground">{plan.name}</strong> (
                      <span className="font-mono text-foreground">{email}</span>) are saved. Switch
                      to NayaPay manual transfer for fastest activation or retry with a supported
                      card.
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <Button
                        type="button"
                        className="h-11 flex-1 bg-gradient-brand font-semibold text-primary-foreground shadow-glow hover:opacity-95"
                        onClick={() => setStep("nayapay")}
                      >
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white p-0.5">
                          <NayaPayIcon className="h-3.5 w-3.5" />
                        </span>
                        Pay via NayaPay instead
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="h-11 flex-1"
                        onClick={() => {
                          setCardNumber("");
                          setCardExp("");
                          setCardCvc("");
                          setCardErrors({});
                          setStep("card");
                          window.setTimeout(() => cardNumberRef.current?.focus(), 0);
                        }}
                      >
                        Try a supported card
                      </Button>
                    </div>

                    <div className="text-center">
                      <a
                        href={supportWaLink(
                          `Hi ISS VisionHub — card payment declined for ${plan.name}. I'd like to pay manually. Name: ${fullName}. Email: ${email}. Amount: PKR ${total.toLocaleString()}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                        Or pay via Bank / JazzCash on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>

          {/* Desktop Order Summary */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <Card className="hidden border-border bg-card p-5 sm:p-6 shadow-card lg:block">
              <OrderSummaryContent
                plan={plan}
                plans={availablePlans}
                tax={tax}
                total={total}
                onPlanChange={handlePlanChange}
                locked={step === "processing" || step === "success"}
              />
            </Card>

            <Card className="border-border bg-card/70 p-4 text-xs text-muted-foreground space-y-2.5">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>ISS VisionHub · Managed Hosting</span>
              </div>
              <p className="leading-relaxed">
                Need help before paying? Reach us on WhatsApp ({CONTACT.whatsappNumber}) or{" "}
                <a href={mailtoLink("Checkout question")} className="text-primary hover:underline">
                  {CONTACT.email}
                </a>
                .
              </p>
              <div className="flex items-center gap-3 pt-1 text-[11px]">
                <a
                  href={supportWaLink(
                    `Hi ISS VisionHub, I have a question during checkout for ${plan.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={mailtoLink(`Checkout help — ${plan.name}`)}
                  className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email support
                </a>
              </div>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}

function OrderSummaryContent({
  plan,
  plans,
  tax,
  total,
  onPlanChange,
  locked,
}: {
  plan: HostingPlan;
  plans: HostingPlan[];
  tax: number;
  total: number;
  onPlanChange: (slug: string) => void;
  locked: boolean;
}) {
  const isCustom = plan.priceMonthly <= 0;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Order summary
        </span>
        <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
          {plan.currency}
        </span>
      </div>

      {!locked && plans.length > 1 && (
        <div className="mt-3">
          <Label htmlFor="summary-plan-select" className="text-[11px] text-muted-foreground">
            Selected plan
          </Label>
          <Select value={plan.slug} onValueChange={onPlanChange}>
            <SelectTrigger id="summary-plan-select" className="mt-1 h-10 bg-background/60 text-xs">
              <SelectValue>
                {plan.name} — {plan.priceLabel}
                {plan.cadence}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {plans.map((p) => (
                <SelectItem key={p.slug} value={p.slug}>
                  {p.name} — {p.priceLabel}
                  {p.cadence}
                  {p.highlight || p.slug === "email-notifications" ? " · Best plan" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-lg font-semibold text-foreground">{plan.name}</span>
          {(plan.highlight || plan.slug === "email-notifications") && (
            <span className="rounded-full bg-gradient-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
              Best plan
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{plan.tagline}</p>
      </div>

      <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
        {plan.features.slice(0, 6).map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
        <div className="flex justify-between gap-2">
          <span className="text-muted-foreground">Plan subtotal</span>
          <span className="font-mono tabular-nums">
            {!isCustom ? `PKR ${plan.priceMonthly.toLocaleString()}` : "Custom quote"}
          </span>
        </div>
        {!isCustom && (
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">{tax > 0 ? "Card processing fee" : "Tax (0%)"}</span>
            <span className="font-mono tabular-nums">PKR {tax.toLocaleString()}</span>
          </div>
        )}
        <div className="flex justify-between gap-2 border-t border-border pt-2.5 font-semibold text-foreground">
          <span>Total due today</span>
          <span className="font-mono text-base tabular-nums text-primary">
            {!isCustom ? `PKR ${total.toLocaleString()}` : "Custom"}
          </span>
        </div>
        {!isCustom && (
          <p className="text-[11px] text-muted-foreground">
            Renews monthly: PKR {plan.priceMonthly.toLocaleString()} via NayaPay (0% tax) · PKR {(plan.priceMonthly + 300).toLocaleString()} via card. Cancel
            anytime.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          <span className="inline-flex items-center gap-1 rounded border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            <SadaPayIcon className="h-3 w-3" /> SadaPay
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            <NayaPayIcon className="h-3 w-3" /> NayaPay
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            <StandardCharteredIcon className="h-3 w-3" /> Standard Chartered
          </span>
        </div>
      </div>
    </div>
  );
}
