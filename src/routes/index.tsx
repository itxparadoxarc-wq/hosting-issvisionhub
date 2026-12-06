import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Rocket, ShieldCheck, Globe, Zap, Server, LifeBuoy, Activity, Gauge, Check, Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WhatsAppFab } from "@/components/contact/ContactCard";
import { CONTACT, mailtoLink } from "@/lib/contact";
import { HOSTING_PLANS } from "@/lib/plans";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ISS VisionHub — Managed Hosting Portal" },
      { name: "description", content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure." },
      { property: "og:title", content: "ISS VisionHub — Managed Hosting Portal" },
      { property: "og:description", content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[80vh]" style={{ backgroundImage: "var(--gradient-glow)" }} />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#plans" className="hover:text-foreground transition-colors">Plans</a>
          <a href="https://issvisionhub.online" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Company</a>
        </nav>
        <Link to="/auth" className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-brand px-5 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]">
          Sign in <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      <section className="relative z-10 mx-auto max-w-5xl px-6 pt-16 pb-24 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
          White-label managed hosting
        </div>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
          Deploy at the speed of <span className="text-gradient-brand">vision</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          ISS VisionHub delivers premium managed hosting for your website — enterprise infrastructure, wrapped in your brand.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#plans" className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-brand px-7 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]">
            View plans <ArrowRight className="h-4 w-4" />
          </a>
          <Link to="/auth" className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card/60 px-7 text-sm font-medium backdrop-blur hover:border-primary/40">
            Sign in to portal
          </Link>
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Rocket, title: "Instant deployments", body: "Push and ship globally in seconds with edge-optimized builds." },
            { icon: ShieldCheck, title: "Automatic SSL", body: "Free, auto-renewing certificates across every custom domain." },
            { icon: Globe, title: "Custom domains", body: "Bring your brand — connect any domain with a single click." },
            { icon: Gauge, title: "Real-time metrics", body: "Bandwidth, response times and Core Web Vitals in one view." },
            { icon: Server, title: "Managed infrastructure", body: "We handle uptime, scaling and backups. You focus on your product." },
            { icon: Mail, title: "Email notifications", body: "Transactional email API with daily and monthly send limits managed for you." },
          ].map((f) => (
            <div key={f.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="plans" className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <Activity className="h-3 w-3" /> Simple, transparent pricing
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">
            Choose your <span className="text-gradient-brand">plan</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Pick a plan and complete checkout in under a minute — card or Easypaisa.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {HOSTING_PLANS.map((p) => (
            <Card key={p.slug} className={`relative flex flex-col border-border bg-card/60 p-6 backdrop-blur ${p.highlight ? "border-primary/50 shadow-glow" : ""}`}>
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[oklch(0.14_0.03_250)]">
                  Most popular
                </div>
              )}
              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-3xl font-semibold">{p.priceLabel}</span>
                <span className="text-sm text-muted-foreground">{p.cadence}</span>
              </div>
              {p.slug === "email-notifications" && (
                <p className="mt-1 text-[11px] text-muted-foreground">+ applicable tax</p>
              )}
              <ul className="mt-5 space-y-2 text-sm flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`mt-6 w-full ${p.highlight ? "bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow" : ""}`}
                variant={p.highlight ? "default" : "outline"}
                onClick={() => {
                  if (p.priceMonthly === 0) {
                    window.location.href = mailtoLink(`Enterprise plan inquiry`, `Hi ISS VisionHub, I am interested in the Enterprise plan.`);
                    return;
                  }
                  navigate({ to: "/checkout", search: { plan: p.slug } });
                }}
              >
                {p.priceMonthly === 0 ? "Contact sales" : `Buy ${p.name}`}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-border bg-background/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2"><Logo /></div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`https://wa.me/${CONTACT.whatsappDigits}`} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">WhatsApp {CONTACT.whatsappNumber}</a>
            <a href={mailtoLink()} className="hover:text-foreground">{CONTACT.email}</a>
          </div>
          <div>© {new Date().getFullYear()} ISS VisionHub · Turning Vision into Success</div>
        </div>
      </footer>

      <WhatsAppFab prefill="Hi ISS VisionHub! I'd like to learn about your hosting plans." />
      <Zap className="hidden" />
      <LifeBuoy className="hidden" />
    </div>
  );
}
