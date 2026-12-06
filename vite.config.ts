// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig, type LovableViteTanstackOptions } from "@lovable.dev/vite-tanstack-config";

// Public backend identifiers — safe to inline. These match .env and guarantee that
// GitHub -> Vercel deployments always have the values even if env vars aren't wired.
const FALLBACK_SUPABASE_URL = "https://jbzgacoinpupfirghepw.supabase.co";
const FALLBACK_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_KBlbm9obRGxzcUzykR2qhA_HlM2lOHX";

const supabaseUrl =
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || FALLBACK_SUPABASE_URL;
const supabasePublishableKey =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  FALLBACK_SUPABASE_PUBLISHABLE_KEY;

// Forwarded directly to Nitro v3 so Vercel Build Output API receives asset cache
// rules, inlined dependencies (no missing runtime node_modules like tslib), and
// baseline security headers in `.vercel/output/config.json`.
const nitroConfig = {
  preset: "vercel",
  noExternals: true,
  routeRules: {
    "/logo.png": {
      headers: {
        "cache-control": "public, max-age=604800, stale-while-revalidate=86400",
      },
    },
    "/favicon.ico": {
      headers: {
        "cache-control": "public, max-age=604800, stale-while-revalidate=86400",
      },
    },
    "/robots.txt": {
      headers: {
        "cache-control": "public, max-age=86400",
      },
    },
    "/_serverFn/**": {
      headers: {
        "cache-control": "no-store",
      },
    },
    "/**": {
      headers: {
        "x-content-type-options": "nosniff",
        "x-frame-options": "SAMEORIGIN",
        "referrer-policy": "strict-origin-when-cross-origin",
        "permissions-policy": "camera=(), microphone=(), geolocation=()",
      },
    },
  },
} as NonNullable<LovableViteTanstackOptions["nitro"]>;

export default defineConfig({
  // GitHub -> Vercel deployments need the Vercel runtime bundle, not the Lovable/Worker default.
  nitro: nitroConfig,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    build: {
      sourcemap: false,
      reportCompressedSize: false,
      cssMinify: "lightningcss",
    },
    environments: {
      client: {
        build: {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (id.includes("node_modules/@supabase/")) return "vendor-supabase";
                if (id.includes("node_modules/@tanstack/")) return "vendor-tanstack";
                if (id.includes("node_modules/lucide-react/")) return "vendor-icons";
                return undefined;
              },
            },
          },
        },
      },
    },
    define: {
      // Public backend config: Vercel projects often only carry VITE_* vars, while
      // server functions read process.env.*. Inline these public values at build time
      // so authenticated server calls do not crash with missing-env errors.
      "process.env.SUPABASE_URL": JSON.stringify(supabaseUrl),
      "process.env.SUPABASE_PUBLISHABLE_KEY": JSON.stringify(supabasePublishableKey),
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(supabaseUrl),
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(supabasePublishableKey),
    },
  },
});
