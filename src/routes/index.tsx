import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Rocket, ShieldCheck, Globe, Zap, Server, LifeBuoy, Activity, Gauge, Check } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { WhatsAppFab } from "@/components/contact/ContactCard";
import { CONTACT, mailtoLink } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ISS Vision Hub — Managed Hosting Portal" },
      { name: "description", content: "Premium white-label managed hosting by ISS Vision Hub. Deploy, scale and monitor with enterprise-grade infrastructure." },
      { property: "og:title", content: "ISS Vision Hub — Managed Hosting Portal" },
      { property: "og:description", content: "Premium white-label managed hosting by ISS Vision Hub. Deploy, scale and monitor with enterprise-grade infrastructure." },
    ],
  }),
  component: LandingPage,
});

const PLANS = [
  {
    name: "Starter",
    price: "PKR 4,999",
    cadence: "/month",
    tagline: "For a professional single-site presence.",
    features: ["1 website hosted", "Automatic SSL", "Custom domain", "Monthly uptime report", "Email support"],
    highlight: false,
  },
  {
    name: "Business",
    price: "PKR 9,999",
    cadence: "/month",
    tagline: "For growing brands that need more.",
    features: ["Up to 3 websites", "Priority deployments", "Automatic SSL & backups", "Performance monitoring", "Priority support (24h)"],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    tagline: "For large sites & custom SLAs.",
    features: ["Unlimited websites", "Dedicated success manager", "Custom SLA & uptime guarantee", "Advanced analytics", "White-glove support"],
    highlight: false,
  },
];

function LandingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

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
          ISS Vision Hub delivers premium managed hosting for your website — enterprise infrastructure, wrapped in your brand.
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
            { icon: LifeBuoy, title: "White-glove support", body: "A dedicated success team, plus in-portal tickets and chat." },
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
            Request a plan and our team will get back to you with next steps and payment details.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <Card key={p.name} className={`relative flex flex-col border-border bg-card/60 p-6 backdrop-blur ${p.highlight ? "border-primary/50 shadow-glow" : ""}`}>
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[oklch(0.14_0.03_250)]">
                  Most popular
                </div>
              )}
              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-3xl font-semibold">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.cadence}</span>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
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
                onClick={() => setSelectedPlan(p.name)}
              >
                Request {p.name}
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
          <div>© {new Date().getFullYear()} ISS Vision Hub · Turning Vision into Success</div>
        </div>
      </footer>

      <RequestPlanDialog plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      <WhatsAppFab prefill="Hi ISS Vision Hub! I'd like to learn about your hosting plans." />
      <Zap className="hidden" />
    </div>
  );
}

function RequestPlanDialog({ plan, onClose }: { plan: string | null; onClose: () => void }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!plan) return;
    if (!fullName || !email) return toast.error("Name and email are required");
    setBusy(true);
    const { error } = await supabase.from("plan_requests").insert({
      full_name: fullName, email, website: website || null, company: company || null,
      plan, message: message || null,
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Request sent — we'll be in touch shortly.");
    setFullName(""); setEmail(""); setWebsite(""); setCompany(""); setMessage("");
    onClose();
  }

  return (
    <Dialog open={!!plan} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request the {plan} plan</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div><Label className="text-xs">Full name</Label><Input className="mt-1" value={fullName} onChange={(e) => setFullName(e.target.value)} /></div>
          <div><Label className="text-xs">Email</Label><Input type="email" className="mt-1" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><Label className="text-xs">Website (optional)</Label><Input className="mt-1" placeholder="acme.com" value={website} onChange={(e) => setWebsite(e.target.value)} /></div>
          <div><Label className="text-xs">Company (optional)</Label><Input className="mt-1" value={company} onChange={(e) => setCompany(e.target.value)} /></div>
          <div><Label className="text-xs">Message (optional)</Label><Textarea className="mt-1" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} /></div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={submit} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
            {busy ? "Sending…" : "Send request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
