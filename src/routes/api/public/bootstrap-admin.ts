import { createFileRoute } from "@tanstack/react-router";

/**
 * Public one-shot bootstrap. Creates the default admin from env if — and only
 * if — no admin currently exists. Idempotent and safe to call on every auth
 * page mount.
 */
export const Route = createFileRoute("/api/public/bootstrap-admin")({
  server: {
    handlers: {
      POST: async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { count, error: cErr } = await supabaseAdmin
          .from("user_roles")
          .select("*", { count: "exact", head: true })
          .eq("role", "admin");
        if (cErr) return Response.json({ status: "error", message: cErr.message }, { status: 500 });
        if ((count ?? 0) > 0) return Response.json({ status: "exists" });

        const email = process.env.DEFAULT_ADMIN_EMAIL;
        const password = process.env.DEFAULT_ADMIN_PASSWORD;
        if (!email || !password) {
          return Response.json({ status: "error", message: "Default admin env vars missing" }, { status: 500 });
        }

        const { data, error } = await supabaseAdmin.auth.admin.createUser({
          email,
          password,
          email_confirm: true,
          user_metadata: { full_name: "Portal Administrator", role: "admin" },
        });
        if (error) return Response.json({ status: "error", message: error.message }, { status: 500 });
        return Response.json({ status: "created", id: data.user?.id });
      },
    },
  },
});
