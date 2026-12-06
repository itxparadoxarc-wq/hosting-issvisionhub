import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  User as UserIcon,
  Save,
  Mail,
  Building2,
  Phone,
  Globe2,
  KeyRound,
  ShieldCheck,
  Palette,
  Eye,
  EyeOff,
  Loader2,
  Check,
} from "lucide-react";
import { WhatsAppBadgeIcon } from "@/components/brand/PaymentBrandIcons";
import { PageHero } from "@/components/dashboard/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { deleteMyAccount } from "@/lib/admin.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Settings — ISS VisionHub Portal" }] }),
  component: SettingsPage,
});

const TIMEZONES = [
  "UTC",
  "Asia/Karachi",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Australia/Sydney",
];

type ThemeMode = "dark" | "light";

function SettingsPage() {
  const navigate = useNavigate();
  const deleteAccountFn = useServerFn(deleteMyAccount);

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [saving, setSaving] = useState(false);

  // Notification preferences
  const [notifDeploy, setNotifDeploy] = useState(true);
  const [notifBilling, setNotifBilling] = useState(true);
  const [notifSecurity, setNotifSecurity] = useState(true);
  const [marketing, setMarketing] = useState(false);

  // Theme preference
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");

  // Password modal
  const [pwOpen, setPwOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  // Delete account modal
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("iss-theme");
      setThemeMode(saved === "light" ? "light" : "dark");
    } catch {
      setThemeMode("dark");
    }

    (async () => {
      const { data } = await supabase.auth
        .getSession()
        .then((r) => ({ data: { user: r.data.session?.user ?? null } }));
      if (!data.user) return;
      setEmail(data.user.email ?? "");
      const metaPrefs = data.user.user_metadata?.notification_prefs as
        | {
            deploy?: boolean;
            billing?: boolean;
            security?: boolean;
            marketing?: boolean;
          }
        | undefined;
      if (metaPrefs) {
        if (typeof metaPrefs.deploy === "boolean") setNotifDeploy(metaPrefs.deploy);
        if (typeof metaPrefs.billing === "boolean") setNotifBilling(metaPrefs.billing);
        if (typeof metaPrefs.security === "boolean") setNotifSecurity(metaPrefs.security);
        if (typeof metaPrefs.marketing === "boolean") setMarketing(metaPrefs.marketing);
      }

      const { data: p } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .maybeSingle();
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

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { data } = await supabase.auth
      .getSession()
      .then((r) => ({ data: { user: r.data.session?.user ?? null } }));
    if (!data.user) {
      setSaving(false);
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
        company: company.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim(),
        timezone,
      } as never)
      .eq("id", data.user.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
  }

  async function submitPasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPwError(null);
    if (newPassword.length < 8) {
      setPwError("Password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError("Passwords do not match");
      return;
    }
    setPwSaving(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPwSaving(false);
    if (error) {
      setPwError(error.message);
      return;
    }
    toast.success("Password updated");
    setPwOpen(false);
    setNewPassword("");
    setConfirmPassword("");
  }

  async function updateNotificationPref(
    key: "deploy" | "billing" | "security" | "marketing",
    value: boolean,
  ) {
    const next = {
      deploy: key === "deploy" ? value : notifDeploy,
      billing: key === "billing" ? value : notifBilling,
      security: key === "security" ? value : notifSecurity,
      marketing: key === "marketing" ? value : marketing,
    };
    if (key === "deploy") setNotifDeploy(value);
    if (key === "billing") setNotifBilling(value);
    if (key === "security") setNotifSecurity(value);
    if (key === "marketing") setMarketing(value);

    const { error } = await supabase.auth.updateUser({
      data: { notification_prefs: next },
    });
    if (error) {
      toast.error("Could not save preference");
      return;
    }
    toast.success("Preference saved");
  }

  function applyTheme(mode: ThemeMode) {
    setThemeMode(mode);
    try {
      localStorage.setItem("iss-theme", mode);
    } catch {
      // ignore storage failure
    }
    if (mode === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
    toast.success(mode === "light" ? "Light theme active" : "Deep Space theme active");
  }

  async function confirmDeleteAccount() {
    if (deleteConfirmText.trim().toUpperCase() !== "DELETE") return;
    setDeleting(true);
    try {
      await deleteAccountFn();
      await supabase.auth.signOut({ scope: "local" });
      toast.success("Account deactivated");
      navigate({ to: "/auth", replace: true });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not deactivate account");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHero
        eyebrow="Account"
        icon={UserIcon}
        title="Profile &"
        accent="settings"
        description="Manage your contact profile, password security, notification preferences, and portal appearance."
      />

      <Tabs defaultValue="profile">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 border border-border bg-card p-1 sm:w-fit">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card className="border-border bg-card p-5 sm:p-6 shadow-card">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-11" />
                ))}
              </div>
            ) : (
              <form onSubmit={saveProfile} className="grid gap-5 sm:grid-cols-2">
                <Field id="set-fullname" icon={UserIcon} label="Full name">
                  <Input
                    id="set-fullname"
                    autoComplete="name"
                    className="h-11 bg-background/60"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ali Khan"
                  />
                </Field>
                <Field id="set-email" icon={Mail} label="Email">
                  <Input id="set-email" className="h-11 bg-background/40" value={email} disabled />
                </Field>
                <Field id="set-company" icon={Building2} label="Company / Brand">
                  <Input
                    id="set-company"
                    autoComplete="organization"
                    className="h-11 bg-background/60"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Inc."
                  />
                </Field>
                <Field id="set-phone" icon={Phone} label="Phone">
                  <Input
                    id="set-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="h-11 bg-background/60"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 123 4567"
                  />
                </Field>
                <Field
                  id="set-wa"
                  icon={WhatsAppBadgeIcon}
                  label="WhatsApp (for ISS VisionHub team)"
                >
                  <Input
                    id="set-wa"
                    type="tel"
                    inputMode="tel"
                    className="h-11 bg-background/60"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+92 300 123 4567"
                  />
                </Field>
                <Field id="set-tz" icon={Globe2} label="Timezone">
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger id="set-tz" className="h-11 bg-background/60">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TIMEZONES.map((tz) => (
                        <SelectItem key={tz} value={tz}>
                          {tz}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <div className="flex justify-end sm:col-span-2">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="h-11 bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    {saving ? "Saving…" : "Save changes"}
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6 space-y-4">
          <Card className="border-border bg-card p-5 sm:p-6 shadow-card">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold">Password</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Update the password you use to sign in to the portal.
                </p>
              </div>
              <Button variant="outline" className="h-10 shrink-0" onClick={() => setPwOpen(true)}>
                Change password
              </Button>
            </div>
          </Card>

          <Card className="border-border bg-card p-5 sm:p-6 shadow-card">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold">
                    Two-factor authentication
                  </h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Authenticator app MFA protection is being rolled out to client accounts.
                </p>
              </div>
              <span className="inline-flex h-9 shrink-0 items-center rounded-lg border border-border bg-background/50 px-3 text-xs font-medium text-muted-foreground">
                Coming soon
              </span>
            </div>
          </Card>

          <Card className="border-destructive/40 bg-card p-5 sm:p-6 shadow-card">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-destructive">
                  Deactivate account
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Disable portal access for this account immediately. Contact support if you need to
                  restore access later.
                </p>
              </div>
              <Button
                variant="outline"
                className="h-10 shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => {
                  setDeleteConfirmText("");
                  setDeleteOpen(true);
                }}
              >
                Deactivate account
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card className="divide-y divide-border border-border bg-card p-5 sm:p-6 shadow-card">
            <Pref
              id="pref-deploy"
              label="Deployment updates"
              description="Domain linking, SSL renewals, and live status notifications."
              checked={notifDeploy}
              onChange={(v) => updateNotificationPref("deploy", v)}
            />
            <Pref
              id="pref-billing"
              label="Billing & invoices"
              description="New monthly invoices and payment confirmation receipts."
              checked={notifBilling}
              onChange={(v) => updateNotificationPref("billing", v)}
            />
            <Pref
              id="pref-security"
              label="Security alerts"
              description="Password updates and critical account notifications."
              checked={notifSecurity}
              onChange={(v) => updateNotificationPref("security", v)}
            />
            <Pref
              id="pref-marketing"
              label="Product announcements"
              description="Occasional updates about new ISS VisionHub hosting capabilities."
              checked={marketing}
              onChange={(v) => updateNotificationPref("marketing", v)}
            />
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="mt-6">
          <Card className="border-border bg-card p-5 sm:p-6 shadow-card">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold">Portal theme</h3>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose Deep Space (matching issvisionhub.online) or Light mode.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <ThemeSwatch
                name="Deep Space (Default)"
                description="Ocean navy surface with teal-emerald highlights"
                active={themeMode === "dark"}
                previewClass="bg-[#071221]"
                accentGradient="var(--gradient-brand)"
                onClick={() => applyTheme("dark")}
              />
              <ThemeSwatch
                name="Light Crisp"
                description="High-contrast daylight workspace"
                active={themeMode === "light"}
                previewClass="bg-[#f7fafc]"
                accentGradient="linear-gradient(135deg, #009c82, #00b85c)"
                onClick={() => applyTheme("light")}
              />
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Change Password Modal */}
      <Dialog
        open={pwOpen}
        onOpenChange={(open) => {
          setPwOpen(open);
          if (!open) {
            setPwError(null);
            setNewPassword("");
            setConfirmPassword("");
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change password</DialogTitle>
            <DialogDescription>Choose a password with at least 8 characters.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submitPasswordChange} noValidate className="space-y-4">
            {pwError && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              >
                {pwError}
              </div>
            )}
            <div>
              <Label htmlFor="cp-new" className="text-xs font-medium">
                New password
              </Label>
              <div className="relative mt-1.5">
                <Input
                  id="cp-new"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  className="h-11 bg-background/60 pr-10"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <Label htmlFor="cp-confirm" className="text-xs font-medium">
                Confirm new password
              </Label>
              <Input
                id="cp-confirm"
                type={showPw ? "text" : "password"}
                autoComplete="new-password"
                className="mt-1.5 h-11 bg-background/60"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setPwOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={pwSaving}
                className="bg-gradient-brand font-semibold text-primary-foreground shadow-glow"
              >
                {pwSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Updating…
                  </>
                ) : (
                  "Update password"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Deactivate Account Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate your portal account?</AlertDialogTitle>
            <AlertDialogDescription>
              This disables portal sign-in for <strong>{email}</strong> immediately. Type{" "}
              <code className="font-mono font-semibold text-foreground">DELETE</code> to confirm.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div>
            <Label htmlFor="delete-confirm-input" className="text-xs font-medium">
              Confirmation
            </Label>
            <Input
              id="delete-confirm-input"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE"
              className="mt-1.5 h-11 bg-background/60 font-mono"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={deleteConfirmText.trim().toUpperCase() !== "DELETE" || deleting}
              onClick={confirmDeleteAccount}
            >
              {deleting ? "Deactivating…" : "Deactivate account"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function Field({
  id,
  icon: Icon,
  label,
  children,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label
        htmlFor={id}
        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
      >
        <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> {label}
      </Label>
      {children}
    </div>
  );
}

function Pref({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <label htmlFor={id} className="cursor-pointer pr-2">
        <div className="text-sm font-medium text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function ThemeSwatch({
  name,
  description,
  active,
  previewClass,
  accentGradient,
  onClick,
}: {
  name: string;
  description: string;
  active?: boolean;
  previewClass: string;
  accentGradient: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        active
          ? "border-primary/70 ring-brand bg-background/60"
          : "border-border hover:border-primary/40"
      }`}
    >
      <div
        className={`relative h-16 overflow-hidden rounded-lg border border-border ${previewClass}`}
      >
        <div
          className="absolute inset-x-3 bottom-2.5 h-2 rounded-full"
          style={{ backgroundImage: accentGradient }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-foreground">{name}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
        {active && (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
            <Check className="h-3 w-3" aria-hidden="true" /> Active
          </span>
        )}
      </div>
    </button>
  );
}
