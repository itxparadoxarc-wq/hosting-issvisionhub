import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Rocket, ShieldCheck, Globe, Zap, Server, LifeBuoy, Activity, Gauge } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ISS VisionHub — Managed Hosting Portal" },
      {
        name: "description",
        content:
          "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure.",
      },
      { property: "og:title", content: "ISS VisionHub — Managed Hosting Portal" },
      { property: "og:description", content: "Premium white-label managed hosting by ISS VisionHub. Deploy, scale and monitor with enterprise-grade infrastructure." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[80vh]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#plans" className="hover:text-foreground transition-colors">
            Plans
          </a>
          <a href="https://issvisionhub.online" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
            Company
          </a>
        </nav>
        <Link
          to="/auth"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-brand px-5 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]"
        >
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
          ISS VisionHub gives your brand a premium client portal for hosting, domains, deployments and support — powered by
          enterprise infrastructure, wrapped in your identity.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/auth"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-brand px-7 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]"
          >
            Access your portal <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://issvisionhub.online"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card/60 px-7 text-sm font-medium backdrop-blur hover:border-primary/40"
          >
            Visit ISS VisionHub
          </a>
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
            { icon: LifeBuoy, title: "White-glove support", body: "A dedicated success team, plus in-portal tickets and chat." },
          ].map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="plans" className="relative z-10 mx-auto max-w-5xl px-6 pb-32 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <Activity className="h-3 w-3" /> Trusted infrastructure
        </div>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">
          Built for teams who ship <span className="text-gradient-brand">calmly</span>.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Sign in to view plans, invoices, projects and deployments in your personalised ISS VisionHub portal.
        </p>
        <Link
          to="/auth"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-brand px-7 text-sm font-semibold text-[oklch(0.14_0.03_250)] shadow-glow transition-transform hover:scale-[1.02]"
        >
          Enter portal <Zap className="h-4 w-4" />
        </Link>
      </section>

      <footer className="relative z-10 border-t border-border bg-background/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo />
          </div>
          <div>© {new Date().getFullYear()} ISS VisionHub · Turning Vision into Success</div>
        </div>
      </footer>
    </div>
  );
}
