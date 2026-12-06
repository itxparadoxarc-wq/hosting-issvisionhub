import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { Logo } from "@/components/brand/Logo";
import { supabase } from "@/integrations/supabase/client";

function NotFoundComponent() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[55vh]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <div className="relative mb-8">
        <Logo asLink />
      </div>
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-elevated">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-6xl font-bold text-gradient-brand tabular-nums">
          404
        </h1>
        <h2 className="mt-4 font-display text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or may have moved to another address.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-brand px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:opacity-95 active:scale-[0.98]"
          >
            Back to home
          </Link>
          <Link
            to="/auth"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background/60 px-5 text-sm font-medium hover:border-primary/40"
          >
            Portal sign in
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    const err = error instanceof Error ? error : new Error(String(error));
    reportLovableError(err, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12"
    >
      <div className="mb-8">
        <Logo asLink />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-elevated">
        <h1 className="font-display text-xl font-semibold tracking-tight">
          This page did not load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something unexpected happened while loading this view. Try refreshing or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-brand px-5 text-sm font-semibold text-primary-foreground shadow-glow cursor-pointer"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background/60 px-5 text-sm font-medium hover:border-primary/40"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "ISS VisionHub — Managed Hosting Portal" },
      {
        name: "description",
        content:
          "Premium white-label managed hosting by ISS VisionHub. Deploy, scale, and monitor with enterprise-grade infrastructure.",
      },
      { name: "author", content: "ISS VisionHub" },
      { property: "og:title", content: "ISS VisionHub — Managed Hosting Portal" },
      {
        property: "og:description",
        content:
          "Premium white-label managed hosting by ISS VisionHub. Deploy, scale, and monitor with enterprise-grade infrastructure.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://hosting.issvisionhub.online" },
      { property: "og:site_name", content: "ISS VisionHub Hosting" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#071221" },
      { name: "twitter:title", content: "ISS VisionHub — Managed Hosting Portal" },
      {
        name: "twitter:description",
        content:
          "Premium white-label managed hosting by ISS VisionHub. Deploy, scale, and monitor with enterprise-grade infrastructure.",
      },
      {
        property: "og:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c2e6497a-5b35-4f5b-b0e2-bc3c4fc4fd61",
      },
      {
        name: "twitter:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c2e6497a-5b35-4f5b-b0e2-bc3c4fc4fd61",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preload", href: "/logo.png", as: "image", type: "image/png" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "shortcut icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/logo.png" },
      {
        rel: "preconnect",
        href: "https://jbzgacoinpupfirghepw.supabase.co",
        crossOrigin: "anonymous",
      },
      { rel: "dns-prefetch", href: "https://jbzgacoinpupfirghepw.supabase.co" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Sora:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-elevated"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("iss-theme");
      if (savedTheme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
    });
    return () => sub.subscription.unsubscribe();
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster richColors closeButton position="top-right" theme="dark" />
    </QueryClientProvider>
  );
}
