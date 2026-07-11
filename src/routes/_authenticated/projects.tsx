import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  FolderGit2, Plus, Search, Globe, Rocket, Circle, ArrowUpRight, HardDrive,
  Server, Filter,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Project = Tables<"projects">;

export const Route = createFileRoute("/_authenticated/projects")({
  head: () => ({ meta: [{ title: "Projects — ISS VisionHub Portal" }] }),
  component: ProjectsPage,
});

const FRAMEWORKS = ["Next.js", "React", "Astro", "Vue", "Svelte", "Static HTML", "WordPress"];
const REGIONS = ["US East", "US West", "EU West", "Asia Pacific"];

function ProjectsPage() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "production" | "preview" | "development">("all");
  const [openCreate, setOpenCreate] = useState(false);

  async function load() {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) {
      toast.error(error.message);
      setProjects([]);
      return;
    }
    setProjects(data ?? []);
  }

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    if (!projects) return null;
    return projects.filter((p) => {
      const matchesQ = q ? p.name.toLowerCase().includes(q.toLowerCase()) : true;
      const matchesF = filter === "all" ? true : p.environment === filter;
      return matchesQ && matchesF;
    });
  }, [projects, q, filter]);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <FolderGit2 className="h-3 w-3" /> Projects
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Your <span className="text-gradient-brand">projects</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Manage deployments, domains and infrastructure across your workspace.
            </p>
          </div>
          <NewProjectDialog open={openCreate} onOpenChange={setOpenCreate} onCreated={load} />
        </div>
      </div>

      <Card className="border-border bg-card/60 p-3 shadow-card backdrop-blur">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects…"
              className="pl-9 bg-background/60"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
              <SelectTrigger className="w-[160px] bg-background/60"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All environments</SelectItem>
                <SelectItem value="production">Production</SelectItem>
                <SelectItem value="preview">Preview</SelectItem>
                <SelectItem value="development">Development</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {filtered === null ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-2xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState onCreate={() => setOpenCreate(true)} hasQuery={q.length > 0 || filter !== "all"} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const statusTone =
    project.status === "online" ? "success" :
    project.status === "building" ? "warning" :
    project.status === "error" ? "destructive" : "muted";

  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: project.id }}
      className="group relative block"
    >
      <Card className="relative h-full overflow-hidden border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
              <FolderGit2 className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-base font-semibold">{project.name}</div>
              <div className="truncate text-xs text-muted-foreground">
                {project.framework ?? "Custom"} · {project.region ?? "auto"}
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusPill tone={statusTone as never} label={project.status} />
          <Badge variant="outline" className="border-border bg-background/40 text-xs capitalize">
            {project.environment}
          </Badge>
        </div>

        <div className="mt-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {project.production_url ?? project.preview_url ?? "No domain configured"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <HardDrive className="h-3.5 w-3.5 shrink-0" />
            <span>{project.bandwidth_used_gb.toFixed(1)} GB bandwidth · {project.storage_used_gb.toFixed(1)} GB storage</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

function StatusPill({ tone, label }: { tone: "success" | "warning" | "destructive" | "muted"; label: string }) {
  const cls =
    tone === "success" ? "bg-success/15 text-success border-success/30" :
    tone === "warning" ? "bg-warning/15 text-warning border-warning/30" :
    tone === "destructive" ? "bg-destructive/15 text-destructive border-destructive/30" :
    "bg-muted text-muted-foreground border-border";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}>
      <Circle className="h-1.5 w-1.5 fill-current" />
      {label}
    </span>
  );
}

function EmptyState({ onCreate, hasQuery }: { onCreate: () => void; hasQuery: boolean }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-4 border-dashed border-border bg-card/40 p-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10">
        <Server className="h-6 w-6 text-primary" />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold">
          {hasQuery ? "No matching projects" : "Deploy your first project"}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground max-w-sm">
          {hasQuery
            ? "Try a different search term or environment filter."
            : "Spin up managed hosting in minutes. We handle SSL, CDN and scaling for you."}
        </p>
      </div>
      {!hasQuery && (
        <Button onClick={onCreate} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
          <Plus className="mr-2 h-4 w-4" /> New project
        </Button>
      )}
    </Card>
  );
}

function NewProjectDialog({
  open, onOpenChange, onCreated,
}: { open: boolean; onOpenChange: (o: boolean) => void; onCreated: () => void }) {
  const [name, setName] = useState("");
  const [framework, setFramework] = useState(FRAMEWORKS[0]);
  const [region, setRegion] = useState(REGIONS[0]);
  const [environment, setEnvironment] = useState<"production" | "preview" | "development">("production");
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!name.trim()) { toast.error("Name your project"); return; }
    setBusy(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) { toast.error("Not signed in"); setBusy(false); return; }
    const { error } = await supabase.from("projects").insert({
      user_id: userData.user.id,
      name: name.trim(),
      framework, region, environment,
      status: "online",
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Project created");
    setName("");
    onOpenChange(false);
    onCreated();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
          <Plus className="mr-2 h-4 w-4" /> New project
        </Button>
      </DialogTrigger>
      <DialogContent className="border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-display">Create project</DialogTitle>
          <DialogDescription>Provision managed hosting with SSL and global CDN.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Project name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="my-portal" />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label>Framework</Label>
              <Select value={framework} onValueChange={setFramework}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {FRAMEWORKS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Region</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {REGIONS.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Environment</Label>
            <Select value={environment} onValueChange={(v) => setEnvironment(v as typeof environment)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="production">Production</SelectItem>
                <SelectItem value="preview">Preview</SelectItem>
                <SelectItem value="development">Development</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={submit} disabled={busy} className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold">
            <Rocket className="mr-2 h-4 w-4" /> {busy ? "Creating…" : "Create project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
