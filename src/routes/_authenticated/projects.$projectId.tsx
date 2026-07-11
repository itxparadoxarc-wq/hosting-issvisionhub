import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft, Globe, ShieldCheck, GitBranch, Clock, HardDrive, Rocket,
  Server, Gauge, Copy, ExternalLink, Plus, Trash2, CheckCircle2, XCircle,
  AlertTriangle, Terminal, Circle, RefreshCw, Star,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Project = Tables<"projects">;
type Domain = Tables<"domains">;
type Deployment = Tables<"deployments">;

export const Route = createFileRoute("/_authenticated/projects/$projectId")({
  head: () => ({ meta: [{ title: "Project — ISS VisionHub Portal" }] }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("projects").select("*").eq("id", projectId).maybeSingle();
    if (error) { toast.error(error.message); return; }
    if (!data) { setNotFound(true); return; }
    setProject(data);
  }, [projectId]);

  useEffect(() => { load(); }, [load]);

  if (notFound) {
    return (
      <Card className="p-12 text-center border-border bg-card">
        <h2 className="font-display text-xl font-semibold">Project not found</h2>
        <p className="mt-1 text-sm text-muted-foreground">It may have been removed or you don't have access.</p>
        <Button className="mt-4" variant="outline" onClick={() => navigate({ to: "/projects" })}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to projects
        </Button>
      </Card>
    );
  }

  if (!project) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 rounded-3xl" />
        <div className="grid gap-4 sm:grid-cols-4"><Skeleton className="h-24 rounded-2xl" /><Skeleton className="h-24 rounded-2xl" /><Skeleton className="h-24 rounded-2xl" /><Skeleton className="h-24 rounded-2xl" /></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> All projects
        </Link>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill status={project.status} />
              <Badge variant="outline" className="border-border bg-card/60 capitalize">{project.environment}</Badge>
              <Badge variant="outline" className="border-border bg-card/60">{project.framework ?? "Custom"}</Badge>
              <Badge variant="outline" className="border-border bg-card/60">{project.region ?? "auto"}</Badge>
            </div>
            <h1 className="mt-3 truncate font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {project.name}
            </h1>
            {(project.production_url || project.preview_url) && (
              <a href={project.production_url ?? project.preview_url!} target="_blank" rel="noreferrer"
                 className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                <Globe className="h-3.5 w-3.5" />
                {project.production_url ?? project.preview_url}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="border-border bg-card/60"><RefreshCw className="mr-2 h-4 w-4" /> Restart</Button>
            <TriggerDeployButton projectId={project.id} onDone={load} />
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Gauge} label="Uptime" value="99.98%" hint="Last 30 days" />
        <MetricCard icon={HardDrive} label="Bandwidth" value={`${project.bandwidth_used_gb.toFixed(1)} GB`} hint="This month" />
        <MetricCard icon={Server} label="Storage" value={`${project.storage_used_gb.toFixed(1)} GB`} hint="Used" />
        <MetricCard icon={Clock} label="Avg. response" value="184 ms" hint="p75 global" />
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="bg-card/60 border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="deployments">Deployments</TabsTrigger>
          <TabsTrigger value="domains">Domains</TabsTrigger>
          <TabsTrigger value="dns">DNS</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <OverviewTab project={project} />
        </TabsContent>
        <TabsContent value="deployments" className="mt-6">
          <DeploymentsTab projectId={project.id} onDeploy={load} />
        </TabsContent>
        <TabsContent value="domains" className="mt-6">
          <DomainsTab projectId={project.id} />
        </TabsContent>
        <TabsContent value="dns" className="mt-6">
          <DnsTab projectId={project.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, hint }: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: string; hint: string;
}) {
  return (
    <Card className="border-border bg-card p-4 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-0.5 font-display text-xl font-semibold">{value}</div>
        </div>
      </div>
      <div className="mt-2 text-xs text-muted-foreground">{hint}</div>
    </Card>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone =
    status === "online" ? "bg-success/15 text-success border-success/30" :
    status === "building" ? "bg-warning/15 text-warning border-warning/30" :
    status === "error" ? "bg-destructive/15 text-destructive border-destructive/30" :
    "bg-muted text-muted-foreground border-border";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tone}`}>
      <Circle className="h-1.5 w-1.5 fill-current" /> {status}
    </span>
  );
}

/* ---------------- Overview ---------------- */
function OverviewTab({ project }: { project: Project }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2 border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Resource usage</h3>
        <div className="mt-4 space-y-4">
          <UsageBar label="Bandwidth" used={project.bandwidth_used_gb} total={1000} unit="GB" />
          <UsageBar label="Storage" used={project.storage_used_gb} total={50} unit="GB" />
          <UsageBar label="CPU" used={22} total={100} unit="%" />
          <UsageBar label="Memory" used={480} total={2048} unit="MB" />
        </div>
      </Card>
      <Card className="border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Environment</h3>
        <dl className="mt-4 space-y-3 text-sm">
          <Row icon={GitBranch} label="Branch" value="main" />
          <Row icon={ShieldCheck} label="SSL" value="Active" tone="success" />
          <Row icon={Server} label="Runtime" value={project.framework ?? "Custom"} />
          <Row icon={Globe} label="Region" value={project.region ?? "auto"} />
        </dl>
      </Card>
    </div>
  );
}

function Row({ icon: Icon, label, value, tone }: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: string; tone?: "success";
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <div className={`text-sm font-medium ${tone === "success" ? "text-success" : ""}`}>{value}</div>
    </div>
  );
}

function UsageBar({ label, used, total, unit }: { label: string; used: number; total: number; unit: string }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className="font-mono tabular-nums">{used} / {total} {unit} · {pct}%</span>
      </div>
      <Progress value={pct} className="h-2 bg-muted [&>div]:bg-gradient-brand" />
    </div>
  );
}

/* ---------------- Deployments ---------------- */
function TriggerDeployButton({ projectId, onDone }: { projectId: string; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  async function trigger() {
    setBusy(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) { setBusy(false); return; }
    const { error } = await supabase.from("deployments").insert({
      project_id: projectId,
      user_id: userData.user.id,
      status: "success",
      branch: "main",
      commit_sha: Math.random().toString(16).slice(2, 9),
      commit_message: "Manual deployment via portal",
      author: userData.user.email ?? "system",
      duration_seconds: 42 + Math.floor(Math.random() * 30),
      environment: "production",
      build_logs: [
        "[00:00] Cloning repository…",
        "[00:04] Installing dependencies",
        "[00:22] Running build",
        "[00:38] Uploading artifacts",
        "[00:42] Deployment succeeded ✓",
      ].join("\n"),
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Deployment triggered");
    onDone();
  }
  return (
    <Button onClick={trigger} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
      <Rocket className="mr-2 h-4 w-4" /> {busy ? "Deploying…" : "Deploy"}
    </Button>
  );
}

function DeploymentsTab({ projectId, onDeploy }: { projectId: string; onDeploy: () => void }) {
  const [items, setItems] = useState<Deployment[] | null>(null);
  const [selected, setSelected] = useState<Deployment | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("deployments").select("*").eq("project_id", projectId)
      .order("created_at", { ascending: false }).limit(50);
    if (error) return toast.error(error.message);
    setItems(data ?? []);
  }, [projectId]);

  useEffect(() => { load(); }, [load]);

  return (
    <Card className="border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border p-4">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent deployments</h3>
        <TriggerDeployButton projectId={projectId} onDone={() => { load(); onDeploy(); }} />
      </div>
      {items === null ? (
        <div className="p-4 space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center text-sm text-muted-foreground">
          <Rocket className="mx-auto mb-2 h-6 w-6 text-primary" />
          No deployments yet. Trigger your first deploy above.
        </div>
      ) : (
        <ol className="relative divide-y divide-border">
          {items.map((d) => (
            <li key={d.id} className="group relative flex items-start gap-4 p-4 transition-colors hover:bg-background/40 cursor-pointer"
                onClick={() => setSelected(d)}>
              <DeployStatusIcon status={d.status} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium">{d.commit_message ?? "Deployment"}</span>
                  <Badge variant="outline" className="border-border bg-background/40 text-[10px] capitalize">{d.environment}</Badge>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><GitBranch className="h-3 w-3" />{d.branch ?? "main"}</span>
                  {d.commit_sha && <span className="font-mono">{d.commit_sha.slice(0, 7)}</span>}
                  <span>{new Date(d.created_at).toLocaleString()}</span>
                  {d.duration_seconds != null && <span>{d.duration_seconds}s</span>}
                  {d.author && <span>· {d.author}</span>}
                </div>
              </div>
              <Terminal className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100" />
            </li>
          ))}
        </ol>
      )}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-display flex items-center gap-2">
              <DeployStatusIcon status={selected?.status ?? "success"} />
              {selected?.commit_message ?? "Deployment"}
            </DialogTitle>
            <DialogDescription>
              {selected && (<>
                <span className="font-mono">{selected.commit_sha?.slice(0, 7)}</span> · {selected.branch ?? "main"} · {new Date(selected.created_at).toLocaleString()}
              </>)}
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-lg border border-border bg-[oklch(0.10_0.02_250)] p-4 max-h-[400px] overflow-auto">
            <pre className="text-xs leading-relaxed font-mono text-foreground/90 whitespace-pre-wrap">
              {selected?.build_logs ?? "No logs available for this deployment."}
            </pre>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function DeployStatusIcon({ status }: { status: string }) {
  if (status === "success") return <CheckCircle2 className="h-5 w-5 text-success shrink-0" />;
  if (status === "building" || status === "pending") return <RefreshCw className="h-5 w-5 text-warning animate-spin shrink-0" />;
  if (status === "failed" || status === "error") return <XCircle className="h-5 w-5 text-destructive shrink-0" />;
  return <AlertTriangle className="h-5 w-5 text-muted-foreground shrink-0" />;
}

/* ---------------- Domains ---------------- */
function DomainsTab({ projectId }: { projectId: string }) {
  const [items, setItems] = useState<Domain[] | null>(null);
  const [open, setOpen] = useState(false);
  const [newDomain, setNewDomain] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("domains").select("*").eq("project_id", projectId)
      .order("is_primary", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setItems(data ?? []);
  }, [projectId]);

  useEffect(() => { load(); }, [load]);

  async function add() {
    if (!newDomain.trim()) return;
    setBusy(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) { setBusy(false); return; }
    const { error } = await supabase.from("domains").insert({
      project_id: projectId,
      user_id: userData.user.id,
      domain: newDomain.trim().toLowerCase(),
      ssl_status: "pending",
      dns_status: "pending",
      is_primary: (items?.length ?? 0) === 0,
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    setNewDomain(""); setOpen(false); load();
    toast.success("Domain added — verify DNS to activate");
  }

  async function remove(id: string) {
    const { error } = await supabase.from("domains").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Domain removed"); load();
  }

  async function makePrimary(id: string) {
    if (!items) return;
    await supabase.from("domains").update({ is_primary: false }).eq("project_id", projectId);
    const { error } = await supabase.from("domains").update({ is_primary: true }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Primary domain updated"); load();
  }

  return (
    <Card className="border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border p-4">
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Custom domains</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">Attach your own domains and SSL certificates.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
              <Plus className="mr-2 h-4 w-4" /> Add domain
            </Button>
          </DialogTrigger>
          <DialogContent className="border-border bg-card">
            <DialogHeader>
              <DialogTitle className="font-display">Add custom domain</DialogTitle>
              <DialogDescription>Point your domain's DNS to our nameservers to activate SSL automatically.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              <Label htmlFor="d">Domain</Label>
              <Input id="d" value={newDomain} onChange={(e) => setNewDomain(e.target.value)} placeholder="app.example.com" />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={add} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">Add domain</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {items === null ? (
        <div className="p-4 space-y-2">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center text-sm text-muted-foreground">
          <Globe className="mx-auto mb-2 h-6 w-6 text-primary" />
          No custom domains yet. Add one to serve your project on your own URL.
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
                <Globe className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-mono text-sm">{d.domain}</span>
                  {d.is_primary && (
                    <Badge className="bg-gradient-brand text-[oklch(0.14_0.03_250)] border-0 text-[10px]">
                      <Star className="mr-1 h-3 w-3" /> Primary
                    </Badge>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                  <StatusChip label="DNS" value={d.dns_status} />
                  <StatusChip label="SSL" value={d.ssl_status} />
                  {d.ssl_expires_at && (
                    <span className="text-muted-foreground">Renews {new Date(d.ssl_expires_at).toLocaleDateString()}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!d.is_primary && (
                  <Button variant="outline" size="sm" onClick={() => makePrimary(d.id)}>
                    <Star className="mr-1 h-3 w-3" /> Make primary
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={() => remove(d.id)}>
                  <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function StatusChip({ label, value }: { label: string; value: string }) {
  const tone =
    value === "verified" || value === "active" ? "bg-success/15 text-success border-success/30" :
    value === "pending" ? "bg-warning/15 text-warning border-warning/30" :
    "bg-destructive/15 text-destructive border-destructive/30";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tone}`}>
      {label} · {value}
    </span>
  );
}

/* ---------------- DNS ---------------- */
type DnsRecord = { id: string; type: string; name: string; value: string; ttl: number };

function DnsTab({ projectId }: { projectId: string }) {
  const key = `dns_records_${projectId}`;
  const [records, setRecords] = useState<DnsRecord[]>([]);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Omit<DnsRecord, "id">>({ type: "A", name: "@", value: "", ttl: 3600 });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setRecords(JSON.parse(raw));
      else setRecords([
        { id: "1", type: "A", name: "@", value: "76.76.21.21", ttl: 3600 },
        { id: "2", type: "CNAME", name: "www", value: "cname.issvisionhub.online", ttl: 3600 },
      ]);
    } catch { /* ignore */ }
  }, [key]);

  useEffect(() => {
    if (records.length) localStorage.setItem(key, JSON.stringify(records));
  }, [records, key]);

  function add() {
    if (!draft.value.trim()) { toast.error("Value is required"); return; }
    setRecords((r) => [...r, { ...draft, id: crypto.randomUUID(), value: draft.value.trim() }]);
    setDraft({ type: "A", name: "@", value: "", ttl: 3600 });
    setOpen(false);
    toast.success("DNS record added");
  }

  function remove(id: string) {
    setRecords((r) => r.filter((x) => x.id !== id));
    toast.success("Record removed");
  }

  function copy(v: string) {
    navigator.clipboard.writeText(v);
    toast.success("Copied");
  }

  return (
    <div className="space-y-6">
      <Card className="border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Nameservers</h3>
        <p className="mt-1 text-sm text-muted-foreground">Point your registrar to these nameservers to delegate DNS.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {["ns1.issvisionhub.online", "ns2.issvisionhub.online"].map((ns) => (
            <button key={ns} onClick={() => copy(ns)}
                    className="group flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-2.5 text-left transition-colors hover:border-primary/40">
              <span className="font-mono text-sm">{ns}</span>
              <Copy className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
            </button>
          ))}
        </div>
      </Card>

      <Card className="border-border bg-card shadow-card">
        <div className="flex items-center justify-between border-b border-border p-4">
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">DNS records</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">Manage A, CNAME, MX and TXT records.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
                <Plus className="mr-2 h-4 w-4" /> Add record
              </Button>
            </DialogTrigger>
            <DialogContent className="border-border bg-card">
              <DialogHeader>
                <DialogTitle className="font-display">New DNS record</DialogTitle>
                <DialogDescription>Changes propagate globally within a few minutes.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label>Type</Label>
                    <Select value={draft.type} onValueChange={(v) => setDraft({ ...draft, type: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["A", "AAAA", "CNAME", "MX", "TXT", "NS"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>TTL</Label>
                    <Input type="number" value={draft.ttl} onChange={(e) => setDraft({ ...draft, ttl: Number(e.target.value) || 3600 })} />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Name</Label>
                  <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="@ or subdomain" />
                </div>
                <div className="grid gap-2">
                  <Label>Value</Label>
                  <Input value={draft.value} onChange={(e) => setDraft({ ...draft, value: e.target.value })} placeholder="e.g. 76.76.21.21" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={add} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">Add record</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>Type</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>TTL</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center text-sm text-muted-foreground py-8">No records</TableCell></TableRow>
            ) : records.map((r) => (
              <TableRow key={r.id} className="border-border">
                <TableCell><Badge variant="outline" className="border-border font-mono">{r.type}</Badge></TableCell>
                <TableCell className="font-mono text-sm">{r.name}</TableCell>
                <TableCell className="font-mono text-sm truncate max-w-[280px]">{r.value}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{r.ttl}s</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" onClick={() => remove(r.id)}>
                    <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
