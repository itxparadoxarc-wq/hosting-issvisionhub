import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Rocket,
  ShieldCheck,
  Globe,
  Server,
  Gauge,
  Check,
  Mail,
  Activity,
  Menu,
  Lock,
  CheckCircle2,
  Sparkles,
  Loader2,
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppFab } from "@/components/contact/ContactCard";
import { CONTACT, mailtoLink, supportWaLink } from "@/lib/contact";
import { HOSTING_PLANS, type HostingPlan } from "@/lib/plans";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ISS VisionHub — Managed Hosting Portal" },
      {
        name: "description",
        content:
          "Premium white-label managed hosting by ISS VisionHub. Deploy, scale, and monitor with enterprise-grade infrastructure.",
      },
      { property: "og:title", content: "ISS VisionHub — Managed Hosting Portal" },
      {
        property: "og:description",
        content:
          "Premium white-label managed hosting by ISS VisionHub. Deploy, scale, and monitor with enterprise-grade infrastructure.",
      },
    ],
  }),
  component: LandingPage,
});

const CAPABILITIES = [
  {
    icon: Rocket,
    title: "Instant deployments",
    body: "Ship updates across a global edge network with zero downtime and sub-second build propagation.",
  },
  {
    icon: ShieldCheck,
    title: "Automatic SSL",
    body: "Managed TLS certificates provisioned and renewed automatically on every connected custom domain.",
  },
  {
    icon: Globe,
    title: "Custom domains",
    body: "Connect your primary brand domain cleanly with verified DNS routing and health monitoring.",
  },
  {
    icon: Gauge,
    title: "Real-time metrics",
    body: "Track site reachability, SSL status, uptime checks, and billing history from one portal.",
  },
  {
    icon: Server,
    title: "Managed infrastructure",
    body: "We handle uptime, scaling, backups, and incident response while you stay focused on growth.",
  },
  {
    icon: Mail,
    title: "Email notifications",
    body: "Managed transactional email API powered by ISS VisionHub with tracked delivery, custom sending domains, and webhook support.",
  },
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Choose a plan and pay",
    body: "Pick your hosting or Email API plan and complete checkout via NayaPay manual transfer or SadaPay, NayaPay, and Standard Chartered cards.",
  },
  {
    step: "02",
    title: "Activate your portal",
    body: "Receive your one-time access code via email or WhatsApp and set your own password in seconds.",
  },
  {
    step: "03",
    title: "Go live and monitor",
    body: "We link your custom domain and SSL while you track uptime, health checks, and invoices in one place.",
  },
];

const FAQS = [
  {
    q: "Which payment methods are accepted at checkout?",
    a: "You can pay directly via NayaPay manual transfer (instant WhatsApp confirmation) or with SadaPay, NayaPay, and Standard Chartered debit/credit cards.",
  },
  {
    q: "How do I receive my portal access after paying?",
    a: "Once your payment is confirmed, our team issues a one-time activation code to your email and WhatsApp. Use it on the Sign In page under Activate Account to set your password.",
  },
  {
    q: "What is the Email Notifications plan for?",
    a: "It gives your website or app a managed transactional email API powered by ISS VisionHub, including up to 100 emails/day, 3,000/month, 3 sending domains, webhooks, and SDK keys.",
  },
  {
    q: "How fast does ISS VisionHub support respond?",
    a: `Our team is available ${CONTACT.hours} with an average response time under ${CONTACT.responseTime} on WhatsApp.`,
  },
];

function LandingPage() {
  const navigate = useNavigate();
  const displayPlans = HOSTING_PLANS;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enterprisePlan, setEnterprisePlan] = useState<HostingPlan | null>(null);

  function handleSelectPlan(plan: HostingPlan) {
    if (plan.priceMonthly === 0) {
      setEnterprisePlan(plan);
      return;
    }
    navigate({ to: "/checkout", search: { plan: plan.slug } });
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-grid-pattern opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
        aria-hidden="true"
      />

      <header className="sticky top-0 z-40 border-b border-border bg-background/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo asLink />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex"
          >
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="#plans" className="transition-colors hover:text-foreground">
              Plans
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
            <a
              href={CONTACT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              issvisionhub.online
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/checkout"
              search={{ plan: "business" }}
              className="hidden h-9 items-center rounded-lg border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 sm:inline-flex"
            >
              Checkout
            </Link>
            <Link
              to="/auth"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-brand px-3 text-xs font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4 sm:text-sm"
            >
              <span>Portal sign in</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="md:hidden h-9 w-9 border-border bg-card"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[min(85vw,320px)] border-l border-border bg-card"
              >
                <SheetHeader className="text-left">
                  <SheetTitle className="font-display">ISS VisionHub</SheetTitle>
                  <SheetDescription>Managed Hosting & Client Portal</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                  {[
                    { href: "#features", label: "Features" },
                    { href: "#how-it-works", label: "How it works" },
                    { href: "#plans", label: "Plans & pricing" },
                    { href: "#faq", label: "FAQ" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground hover:bg-muted"
                    >
                      {item.label}
                    </a>
                  ))}
                  <Link
                    to="/checkout"
                    search={{ plan: "business" }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    Start checkout
                  </Link>
                  <a
                    href={CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <span>Main website (issvisionhub.online)</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </nav>
                <div className="mt-6 border-t border-border pt-5 space-y-2.5">
                  <Button
                    asChild
                    className="w-full h-11 bg-gradient-brand text-primary-foreground font-semibold shadow-glow"
                  >
                    <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                      Sign in to portal
                    </Link>
                  </Button>
                  <a
                    href={supportWaLink("Hi ISS VisionHub! I'd like help choosing a hosting plan.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    WhatsApp support
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10 pb-20">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 lg:pt-20 lg:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <a
                href={CONTACT.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-brand" aria-hidden="true" />
                <span>Official hosting arm of issvisionhub.online</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              </a>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
                Deploy at the speed of <span className="text-gradient-brand">vision</span>.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Enterprise-grade managed hosting and transactional email infrastructure by ISS
                VisionHub — wrapped in your brand with transparent PKR billing and live support.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#plans"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-brand px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span>Explore hosting plans</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/auth"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-card/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Client portal sign in
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  Auto-renewed SSL included
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  5-min WhatsApp response
                </span>
                <span className="inline-flex flex-wrap items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-primary mr-0.5" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                    <SadaPayIcon className="h-3.5 w-3.5" /> SadaPay
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                    <NayaPayIcon className="h-3.5 w-3.5" /> NayaPay
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                    <StandardCharteredIcon className="h-3.5 w-3.5" /> Standard Chartered
                  </span>
                </span>
              </div>
            </div>

            {/* Infrastructure Preview Console */}
            <Card className="relative overflow-hidden rounded-3xl border-border bg-gradient-surface p-6 shadow-elevated">
              <div
                className="pointer-events-none absolute inset-0"
                style={{ backgroundImage: "var(--gradient-glow)" }}
                aria-hidden="true"
              />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-foreground">
                        Managed Infrastructure
                      </div>
                      <div className="font-mono text-[11px] text-muted-foreground">
                        hosting.issvisionhub.online
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                    All systems operational
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-background/55 p-3.5">
                    <div className="text-[11px] font-medium text-muted-foreground">Uptime SLA</div>
                    <div className="mt-1 font-display text-2xl font-semibold tabular-nums">
                      99.9%
                    </div>
                    <div className="mt-0.5 text-[11px] text-success">24/7 active checks</div>
                  </div>
                  <div className="rounded-xl border border-border bg-background/55 p-3.5">
                    <div className="text-[11px] font-medium text-muted-foreground">Starting at</div>
                    <div className="mt-1 font-display text-2xl font-semibold tabular-nums">
                      PKR 2,250
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      Email API & Web Hosting
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 rounded-xl border border-border bg-background/55 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Included on every managed site
                  </div>
                  {[
                    "Edge DNS & automatic HTTPS certificates",
                    "Client portal access for uptime & invoices",
                    "Guided onboarding via WhatsApp or email",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Capabilities */}
        <section id="features" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Infrastructure stack
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything required to keep your site{" "}
              <span className="text-gradient-brand">fast and online</span>
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Built for agencies, businesses, and stores served by ISS VisionHub — zero server
              babysitting required.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((f) => (
              <Card
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border-border bg-card p-6 shadow-card transition-colors hover:border-primary/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-gradient-brand-soft">
                  <f.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <div className="rounded-3xl border border-border bg-gradient-surface p-6 sm:p-10 shadow-card">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Onboarding workflow
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  From checkout to live portal in three steps
                </h2>
              </div>
              <Link
                to="/checkout"
                search={{ plan: "business" }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                Start with Business plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {ONBOARDING_STEPS.map((s) => (
                <div key={s.step} className="rounded-2xl border border-border bg-background/55 p-5">
                  <div className="font-mono text-xs font-bold tracking-wider text-primary">
                    STEP {s.step}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              Simple, transparent pricing
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Choose your <span className="text-gradient-brand">plan</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
              Select a managed hosting tier or Email API add-on and complete checkout in under a
              minute — card or NayaPay transfer.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              All paid plans are billed in PKR · NayaPay: 0% tax · Card: + PKR 300 processing fee, shown upfront before
              payment.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
            {displayPlans.map((p) => {
              const isEmail = p.slug === "email-notifications";
              const isEnterprise = p.priceMonthly === 0;
              const isBest = Boolean(p.highlight || isEmail);
              return (
                <Card
                  key={p.slug}
                  className={`relative flex flex-col border-border bg-card p-6 transition-colors ${
                    isBest
                      ? "border-primary/70 ring-brand bg-gradient-surface shadow-elevated"
                      : "shadow-card hover:border-primary/35"
                  }`}
                >
                  {isBest && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gradient-brand px-3.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-glow">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {p.badge ?? "Best plan"}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                        isBest
                          ? "border-primary/35 bg-primary/10 text-primary"
                          : "border-border bg-background/60 text-muted-foreground"
                      }`}
                    >
                      {isEmail
                        ? "ISS VisionHub Email API"
                        : isEnterprise
                          ? "Custom SLA"
                          : "Managed Hosting"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 min-h-[2.5rem] text-sm leading-snug text-muted-foreground">
                    {p.tagline}
                  </p>

                  <div className="mt-5 border-y border-border py-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                        {p.priceLabel}
                      </span>
                      {p.cadence && (
                        <span className="text-sm text-muted-foreground">{p.cadence}</span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {isEnterprise
                        ? "Tailored volume & dedicated SLA"
                        : "NayaPay 0% tax · Card + PKR 300 fee"}
                    </div>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span className="text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className={`mt-6 h-11 w-full ${
                      isBest
                        ? "bg-gradient-brand font-semibold text-primary-foreground shadow-glow hover:opacity-95"
                        : "border-border bg-background/50 hover:border-primary/50 hover:bg-background"
                    }`}
                    variant={isBest ? "default" : "outline"}
                    onClick={() => handleSelectPlan(p)}
                  >
                    {isEnterprise ? "Request custom quote" : `Choose ${p.name}`}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Card>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-4xl px-4 pb-8 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Everything you need to know about billing, activation, and support.
            </p>
          </div>
          <Card className="mt-8 border-border bg-card px-5 py-2 sm:px-6 shadow-card">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className="border-border last:border-b-0"
                >
                  <AccordionTrigger className="py-4 text-left font-display text-sm sm:text-base font-medium hover:no-underline hover:text-primary">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border bg-sidebar">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <Logo asLink />
              <p className="text-xs leading-relaxed text-muted-foreground">
                Managed web hosting, SSL automation, and transactional email delivery — powered by
                ISS VisionHub.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Hosting Portal
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Infrastructure features
                  </a>
                </li>
                <li>
                  <a href="#plans" className="hover:text-foreground transition-colors">
                    Plans & pricing
                  </a>
                </li>
                <li>
                  <Link
                    to="/checkout"
                    search={{ plan: "business" }}
                    className="hover:text-foreground transition-colors"
                  >
                    Checkout
                  </Link>
                </li>
                <li>
                  <Link to="/auth" className="hover:text-foreground transition-colors">
                    Client sign in
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                ISS VisionHub
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href={CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    Main website <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Direct Support
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href={supportWaLink("Hi ISS VisionHub! I have a question about hosting plans.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                    WhatsApp {CONTACT.whatsappNumber}
                  </a>
                </li>
                <li>
                  <a href={mailtoLink()} className="hover:text-foreground transition-colors">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="text-xs">{CONTACT.hours}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 pb-16 text-xs text-muted-foreground sm:flex-row sm:items-center sm:pb-0 sm:pr-20">
            <div>© {new Date().getFullYear()} ISS VisionHub · Turning Vision into Success</div>
            <div className="flex flex-wrap items-center gap-2">
              <span>Accepted:</span>
              <span className="inline-flex items-center gap-1 rounded border border-border bg-card/60 px-2 py-0.5 text-[11px] font-medium text-foreground">
                <SadaPayIcon className="h-3 w-3" /> SadaPay
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-border bg-card/60 px-2 py-0.5 text-[11px] font-medium text-foreground">
                <NayaPayIcon className="h-3 w-3" /> NayaPay
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-border bg-card/60 px-2 py-0.5 text-[11px] font-medium text-foreground">
                <StandardCharteredIcon className="h-3 w-3" /> Standard Chartered
              </span>
            </div>
          </div>
        </div>
      </footer>

      <EnterpriseQuoteDialog plan={enterprisePlan} onClose={() => setEnterprisePlan(null)} />

      <WhatsAppFab prefill="Hi ISS VisionHub! I'd like to learn about your hosting plans." />
    </div>
  );
}

function EnterpriseQuoteDialog({
  plan,
  onClose,
}: {
  plan: HostingPlan | null;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submitQuote(e: React.FormEvent) {
    e.preventDefault();
    if (!plan) return;
    if (!fullName.trim() || !email.trim()) {
      toast.error("Please enter your full name and email address.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("plan_requests").insert({
      full_name: fullName.trim(),
      email: email.trim(),
      company: company.trim() || null,
      website: website.trim() || null,
      plan: plan.name,
      message: message.trim() || null,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Enterprise inquiry sent — our team will reply shortly.");
    setFullName("");
    setEmail("");
    setCompany("");
    setWebsite("");
    setMessage("");
    onClose();
  }

  return (
    <Dialog
      open={!!plan}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">
            Request {plan?.name ?? "Enterprise"} quote
          </DialogTitle>
          <DialogDescription>
            Share your requirements and our engineers will tailor a custom SLA and hosting setup.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submitQuote} className="space-y-3.5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="eq-name" className="text-xs font-medium">
                Full name *
              </Label>
              <Input
                id="eq-name"
                autoComplete="name"
                required
                className="mt-1.5 h-11 bg-background/60"
                placeholder="Ali Khan"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="eq-email" className="text-xs font-medium">
                Work email *
              </Label>
              <Input
                id="eq-email"
                type="email"
                autoComplete="email"
                required
                className="mt-1.5 h-11 bg-background/60"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="eq-company" className="text-xs font-medium">
                Company (optional)
              </Label>
              <Input
                id="eq-company"
                autoComplete="organization"
                className="mt-1.5 h-11 bg-background/60"
                placeholder="Acme Pvt Ltd"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="eq-website" className="text-xs font-medium">
                Website (optional)
              </Label>
              <Input
                id="eq-website"
                autoComplete="url"
                className="mt-1.5 h-11 bg-background/60"
                placeholder="yourdomain.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="eq-message" className="text-xs font-medium">
              Traffic, sites, or SLA requirements (optional)
            </Label>
            <Textarea
              id="eq-message"
              rows={3}
              className="mt-1.5 bg-background/60"
              placeholder="Number of websites, expected monthly traffic, custom compliance needs..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/40 px-3 py-2.5 text-xs text-muted-foreground">
            <span>Prefer instant chat?</span>
            <div className="flex items-center gap-3">
              <a
                href={supportWaLink(
                  "Hi ISS VisionHub, I'd like to discuss the Enterprise hosting plan.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={mailtoLink(
                  "Enterprise plan inquiry",
                  "Hi ISS VisionHub, I am interested in the Enterprise plan.",
                )}
                className="font-semibold text-primary hover:underline"
              >
                Email sales
              </a>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={busy}
              className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                "Send request"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
