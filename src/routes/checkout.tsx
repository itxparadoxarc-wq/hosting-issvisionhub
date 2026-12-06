import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, CreditCard, Loader2, ShieldCheck,
  AlertTriangle, Smartphone, Building2, CheckCircle2,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HOSTING_PLANS, findPlanBySlug, type HostingPlan } from "@/lib/plans";
import { supportWaLink } from "@/lib/contact";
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

type Step = "details" | "payment" | "easypaisa" | "card" | "processing" | "success" | "declined";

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

function CheckoutPage() {
  const { plan: planSlug } = Route.useSearch();
  const navigate = useNavigate();
  const plan: HostingPlan =
    findPlanBySlug(planSlug) ??
    HOSTING_PLANS.find((p) => p.slug === "business")!;

  const [step, setStep] = useState<Step>("details");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const brand = useMemo(() => {
    const n = onlyDigits(cardNumber);
    if (n === ACCEPTED.number) return "nayapay" as const;
    return "unknown" as const;
  }, [cardNumber]);

  const tax = plan.priceMonthly > 0 ? Math.round(plan.priceMonthly * 0.05) : 0;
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
      const ok =
        num === ACCEPTED.number &&
        exp === ACCEPTED.exp &&
        cvc === ACCEPTED.cvc;
      setStep(ok ? "success" : "declined");
    }, 2200);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[50vh]" style={{ backgroundImage: "var(--gradient-glow)" }} />
      <header className="relative z-10 mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Logo />
        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-3xl px-6 pb-20">
        <div className="mb-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Checkout</div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">
            {plan.name} <span className="text-gradient-brand">plan</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <Card className="border-border bg-card/80 p-6 shadow-card backdrop-blur">
            {step === "details" && (
              <div className="space-y-4">
                <h2 className="font-display text-lg font-semibold">Your details</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label className="text-xs">Full name *</Label>
                    <Input className="mt-1" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ali Khan" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="text-xs">Email *</Label>
                    <Input type="email" className="mt-1" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
                  </div>
                  <div>
                    <Label className="text-xs">Phone</Label>
                    <Input className="mt-1" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03xx xxxxxxx" />
                  </div>
                  <div>
                    <Label className="text-xs">Company</Label>
                    <Input className="mt-1" value={company} onChange={(e) => setCompany(e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="text-xs">Website (optional)</Label>
                    <Input className="mt-1" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="yourdomain.com" />
                  </div>
                </div>
                <Button className="w-full bg-gradient-brand font-semibold text-[oklch(0.14_0.03_250)] shadow-glow" onClick={goDetailsNext}>
                  Continue to payment <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}

            {step === "payment" && (
              <div className="space-y-4">
                <button type="button" className="text-xs text-muted-foreground hover:text-foreground" onClick={() => setStep("details")}>
                  ← Edit details
                </button>
                <h2 className="font-display text-lg font-semibold">Payment method</h2>
                <p className="text-sm text-muted-foreground">Choose how you want to pay for this subscription.</p>
                <div className="grid gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("easypaisa")}
                    className="flex items-start gap-3 rounded-xl border border-border bg-background/60 p-4 text-left transition hover:border-primary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">Easypaisa transfer</div>
                      <div className="text-xs text-muted-foreground">Send to our Easypaisa account, then confirm with reference.</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("card")}
                    className="flex items-start gap-3 rounded-xl border border-border bg-background/60 p-4 text-left transition hover:border-primary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">Card payment</div>
                      <div className="text-xs text-muted-foreground">SadaPay, NayaPay & Standard Chartered cards only.</div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">SadaPay</span>
                        <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">NayaPay</span>
                        <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">Standard Chartered</span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {step === "easypaisa" && (
              <div className="space-y-4">
                <button type="button" className="text-xs text-muted-foreground hover:text-foreground" onClick={() => setStep("payment")}>
                  ← Change method
                </button>
                <h2 className="font-display text-lg font-semibold">Easypaisa transfer</h2>
                <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm space-y-2">
                  <div className="flex justify-between"><span className="text-muted-foreground">Account title</span><span className="font-medium">ISS VisionHub</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Easypaisa number</span><span className="font-mono font-medium">0371 9069998</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Amount</span><span className="font-semibold">PKR {total.toLocaleString()}</span></div>
                </div>
                <p className="text-xs text-muted-foreground">
                  After transferring, send the screenshot on WhatsApp. We activate your plan within minutes.
                </p>
                <a
                  href={supportWaLink(
                    `Hi ISS VisionHub — I paid PKR ${total.toLocaleString()} via Easypaisa for the ${plan.name} plan. Name: ${fullName}. Email: ${email}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  I've paid — send proof on WhatsApp
                </a>
              </div>
            )}

            {step === "card" && (
              <div className="space-y-4">
                <button type="button" className="text-xs text-muted-foreground hover:text-foreground" onClick={() => setStep("payment")}>
                  ← Change method
                </button>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold">Card details</h2>
                  {brand === "nayapay" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-400 ring-1 ring-violet-500/30">
                      NayaPay
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Accepted: <strong>SadaPay</strong>, <strong>NayaPay</strong>, <strong>Standard Chartered</strong> only. Other cards will be declined.
                </p>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs">Card number</Label>
                    <Input
                      className="mt-1 font-mono tracking-wider"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="XXXX XXXX XXXX XXXX"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Name on card</Label>
                    <Input className="mt-1" autoComplete="cc-name" value={cardName} onChange={(e) => setCardName(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Expiry</Label>
                      <Input
                        className="mt-1 font-mono"
                        placeholder="MM/YY"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        value={cardExp}
                        onChange={(e) => setCardExp(formatExp(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Security code</Label>
                      <Input
                        className="mt-1 font-mono"
                        placeholder="CVC"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(onlyDigits(e.target.value).slice(0, 4))}
                      />
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-gradient-brand font-semibold text-[oklch(0.14_0.03_250)] shadow-glow" onClick={startCardPay}>
                  <ShieldCheck className="mr-2 h-4 w-4" /> Pay PKR {total.toLocaleString()}
                </Button>
              </div>
            )}

            {step === "processing" && (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <div>
                  <div className="font-display text-lg font-semibold">Processing payment…</div>
                  <p className="mt-1 text-sm text-muted-foreground">Contacting issuer. Do not close this window.</p>
                </div>
              </div>
            )}

            {step === "success" && (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <div className="font-display text-xl font-semibold">Payment successful</div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    NayaPay card charged · {plan.name} plan activated for {email || "your account"}.
                  </p>
                </div>
                <Button className="mt-2" onClick={() => navigate({ to: "/auth" })}>
                  Go to portal sign-in
                </Button>
              </div>
            )}

            {step === "declined" && (
              <div className="space-y-4 py-4">
                <div className="flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-destructive" />
                  <div>
                    <div className="font-semibold text-destructive">Card not accepted</div>
                    <p className="mt-1 text-sm text-destructive/90">
                      This bank card is not supported on our gateway. We only accept{" "}
                      <strong>SadaPay</strong>, <strong>NayaPay</strong>, and <strong>Standard Chartered</strong> cards.
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Pay via Easypaisa instead — fastest activation — or try a supported card.
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white" onClick={() => setStep("easypaisa")}>
                    Pay with Easypaisa
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => { setCardNumber(""); setCardExp(""); setCardCvc(""); setStep("card"); }}>
                    Try another card
                  </Button>
                </div>
                <a
                  href={supportWaLink(
                    `Hi ISS VisionHub — card payment failed for ${plan.name}. I will pay manually. Name: ${fullName}. Email: ${email}. Amount: PKR ${total.toLocaleString()}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs text-muted-foreground hover:text-foreground"
                >
                  Or message us on WhatsApp to pay manually →
                </a>
              </div>
            )}
          </Card>

          <aside className="space-y-4">
            <Card className="border-border bg-card/80 p-5 shadow-card">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Order summary</div>
              <div className="mt-3 font-display text-lg font-semibold">{plan.name}</div>
              <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                {plan.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-1 border-t border-border pt-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{plan.priceMonthly > 0 ? `PKR ${plan.priceMonthly.toLocaleString()}` : "Custom"}</span>
                </div>
                {plan.priceMonthly > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (est.)</span>
                    <span>PKR {tax.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold pt-1">
                  <span>Total due today</span>
                  <span>{plan.priceMonthly > 0 ? `PKR ${total.toLocaleString()}` : "Contact us"}</span>
                </div>
              </div>
            </Card>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground px-1">
              <Building2 className="h-3.5 w-3.5" />
              Secure checkout · ISS VisionHub
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
