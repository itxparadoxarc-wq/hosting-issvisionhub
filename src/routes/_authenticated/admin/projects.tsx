import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { FolderGit2, Search, Power } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/admin/projects")({
  head: () => ({ meta: [{ title: "All projects — Admin — ISS VisionHub" }] }),
  component: AdminProjectsPage,
});

type Project = Tables<"projects">;
type Profile = Pick<Tables<"profiles">, "id" | "full_name" | "client_domain">;

function AdminProjectsPage() {
  const [rows, setRows] = useState<Project[] | null>(null);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [q, setQ] = useState("");

  async function load() {
    const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
    if (error) return toast.error(error.message);
    setRows(data ?? []);
    const ids = Array.from(new Set((data ?? []).map((r) => r.user_id).filter(Boolean)));
    if (ids.length) {
      const { data: ps } = await supabase.from("profiles").select("id,full_name,client_domain").in("id", ids);
      setProfiles(Object.fromEntries((ps ?? []).map((p) => [p.id, p])));
    }
  }
  useEffect(() => { load(); }, []);

  async function toggleStatus(p: Project) {
    const next = p.status === "suspended" ? "active" : "suspended";
    const { error } = await supabase.from("projects").update({ status: next }).eq("id", p.id);
    if (error) return toast.error(error.message);
    toast.success(next === "suspended" ? "Project suspended" : "Project resumed");
    load();
  }

  const filtered = rows?.filter((p) => {
    const prof = profiles[p.user_id];
    return (
      !q ||
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      (p.framework ?? "").toLowerCase().includes(q.toLowerCase()) ||
      (prof?.client_domain ?? "").toLowerCase().includes(q.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <FolderGit2 className="h-3 w-3" /> All projects
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Platform <span className="text-gradient-brand">projects</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Every client's projects — suspend or resume from here.</p>
        </div>
      </div>

      <Card className="border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="h-9 border-none bg-transparent focus-visible:ring-0" />
        </div>
      </Card>

      <Card className="border-border bg-card shadow-card overflow-hidden">
        {rows === null ? (
          <div className="p-4 space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : filtered && filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">No projects yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-background/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Project</th>
                  <th className="p-3 text-left">Owner</th>
                  <th className="p-3 text-left">Framework</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Created</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered!.map((p) => {
                  const prof = profiles[p.user_id];
                  return (
                    <tr key={p.id} className="hover:bg-background/40">
                      <td className="p-3 font-medium">{p.name}</td>
                      <td className="p-3 text-xs text-muted-foreground">
                        {prof?.full_name ?? "—"}
                        <div className="font-mono">{prof?.client_domain ?? ""}</div>
                      </td>
                      <td className="p-3 text-xs">{p.framework ?? "—"}</td>
                      <td className="p-3">
                        <Badge className={
                          p.status === "active" ? "bg-success/15 text-success border-success/30" :
                          p.status === "suspended" ? "border-destructive/40 text-destructive" :
                          "bg-warning/15 text-warning border-warning/30"
                        }>{p.status}</Badge>
                      </td>
                      <td className="p-3 text-xs text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</td>
                      <td className="p-3 text-right">
                        <Button variant="outline" size="sm" onClick={() => toggleStatus(p)}>
                          <Power className="mr-2 h-3.5 w-3.5" />
                          {p.status === "suspended" ? "Resume" : "Suspend"}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
