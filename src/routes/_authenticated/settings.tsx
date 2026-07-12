import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { User as UserIcon, Save, Mail, Building2, Phone, Globe2, KeyRound, ShieldCheck, Palette, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Settings — ISS VisionHub Portal" }] }),
  component: SettingsPage,
});

const TIMEZONES = ["UTC", "America/New_York", "America/Los_Angeles", "Europe/London", "Europe/Berlin", "Asia/Kolkata", "Asia/Singapore", "Australia/Sydney"];

function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [saving, setSaving] = useState(false);

  // Preferences
  const [notifDeploy, setNotifDeploy] = useState(true);
  const [notifBilling, setNotifBilling] = useState(true);
  const [notifSecurity, setNotifSecurity] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession().then(r => ({ data: { user: r.data.session?.user ?? null } }));
      if (!data.user) return;
      setEmail(data.user.email ?? "");
      const { data: p } = await supabase.from("profiles").select("*").eq("id", data.user.id).maybeSingle();
      if (p) {
        setFullName(p.full_name ?? "");
        setCompany(p.company ?? "");
        setPhone(p.phone ?? "");
        setWhatsapp((p as { whatsapp?: string | null }).whatsapp ?? "");
        setTimezone(p.timezone ?? "UTC");
      }
      setLoading(false);
    })();
  }, []);

  async function saveProfile() {
    setSaving(true);
    const { data } = await supabase.auth.getSession().then(r => ({ data: { user: r.data.session?.user ?? null } }));
    if (!data.user) { setSaving(false); return; }
    const { error } = await supabase.from("profiles").update({
      full_name: fullName, company, phone, whatsapp, timezone,
    } as never).eq("id", data.user.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
  }

  async function changePassword() {
    const pw = prompt("Enter a new password (min. 8 characters):");
    if (!pw) return;
    if (pw.length < 8) return toast.error("Password must be at least 8 characters");
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) return toast.error(error.message);
    toast.success("Password updated");
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 sm:p-8 shadow-elevated">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "var(--gradient-glow)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <UserIcon className="h-3 w-3" /> Account
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Profile & <span className="text-gradient-brand">settings</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Manage your account, security and notifications.</p>
        </div>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="bg-card/60 border border-border">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card className="border-border bg-card p-6 shadow-card">
            {loading ? (
              <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field icon={UserIcon} label="Full name">
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ada Lovelace" />
                </Field>
                <Field icon={Mail} label="Email">
                  <Input value={email} disabled />
                </Field>
                <Field icon={Building2} label="Company">
                  <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Inc." />
                </Field>
                <Field icon={Phone} label="Phone">
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+92 300 123 4567" />
                </Field>
                <Field icon={MessageCircle} label="WhatsApp (for ISS VisionHub team)">
                  <Input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+92 300 123 4567" />
                </Field>
                <Field icon={Globe2} label="Timezone">
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {TIMEZONES.map(tz => <SelectItem key={tz} value={tz}>{tz}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
                <div className="sm:col-span-2 flex justify-end">
                  <Button onClick={saveProfile} disabled={saving}
                          className="bg-gradient-brand text-[oklch(0.14_0.03_250)] font-semibold shadow-glow">
                    <Save className="mr-2 h-4 w-4" /> {saving ? "Saving…" : "Save changes"}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6 space-y-4">
          <Card className="border-border bg-card p-6 shadow-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-primary" />
                  <h3 className="font-display text-base font-semibold">Password</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Update the password you use to sign in.</p>
              </div>
              <Button variant="outline" onClick={changePassword}>Change password</Button>
            </div>
          </Card>
          <Card className="border-border bg-card p-6 shadow-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <h3 className="font-display text-base font-semibold">Two-factor authentication</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Add an extra layer of security with an authenticator app.</p>
              </div>
              <Button variant="outline" disabled>Coming soon</Button>
            </div>
          </Card>
          <Card className="border-destructive/40 bg-card p-6 shadow-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-semibold text-destructive">Delete account</h3>
                <p className="mt-1 text-sm text-muted-foreground">Permanently remove your account and all data.</p>
              </div>
              <Button variant="outline" className="border-destructive/40 text-destructive hover:bg-destructive/10">
                Delete
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card className="border-border bg-card p-6 shadow-card divide-y divide-border">
            <Pref label="Deployment updates" description="Success, failure and rollback events."
                  checked={notifDeploy} onChange={setNotifDeploy} />
            <Pref label="Billing & invoices" description="Payment receipts and plan changes."
                  checked={notifBilling} onChange={setNotifBilling} />
            <Pref label="Security alerts" description="New sign-ins, SSL renewals, permission changes."
                  checked={notifSecurity} onChange={setNotifSecurity} />
            <Pref label="Product news" description="Occasional updates about new features."
                  checked={marketing} onChange={setMarketing} />
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="mt-6">
          <Card className="border-border bg-card p-6 shadow-card">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" />
              <h3 className="font-display text-base font-semibold">Theme</h3>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">This portal is tuned for a premium dark aesthetic.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <ThemeSwatch name="Deep Space" active gradient="var(--gradient-brand)" />
              <ThemeSwatch name="Aurora" gradient="linear-gradient(135deg,oklch(0.72_0.16_150),oklch(0.68_0.16_230))" />
              <ThemeSwatch name="Sunset" gradient="linear-gradient(135deg,oklch(0.72_0.18_35),oklch(0.62_0.22_10))" />
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ icon: Icon, label, children }: {
  icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </Label>
      {children}
    </div>
  );
}

function Pref({ label, description, checked, onChange }: {
  label: string; description: string; checked: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function ThemeSwatch({ name, active, gradient }: { name: string; active?: boolean; gradient: string }) {
  return (
    <button className={`group relative overflow-hidden rounded-xl border p-3 text-left transition-all ${
      active ? "border-primary/60 shadow-glow" : "border-border hover:border-primary/40"
    }`}>
      <div className="h-16 rounded-lg" style={{ backgroundImage: gradient }} />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-medium">{name}</span>
        {active && <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">Active</span>}
      </div>
    </button>
  );
}
