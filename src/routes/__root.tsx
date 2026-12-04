import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Heart, Home, Search } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { RequestsDrawer } from "@/components/RequestsDrawer";
import { SearchDialog } from "@/components/SearchDialog";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MobileNav } from "@/components/MobileNav";
import { openSearch } from "@/lib/search-store";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const themeScript = `(() => {
  try {
    const stored = localStorage.getItem("nido:theme");
    const dark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch (_) {}
})();`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="glass w-full max-w-md rounded-[2rem] p-10 text-center">
        <h1 className="font-display text-7xl font-semibold tracking-tight text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="glass w-full max-w-md rounded-[2rem] p-10 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Cette page n'a pas pu se charger
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Une erreur est survenue. Vous pouvez réessayer ou revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="glass-subtle inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nido — Location & colocation" },
      {
        name: "description",
        content:
          "Studios, appartements et colocations charges comprises, avec visites et dossiers en ligne.",
      },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Nido — Location & colocation" },
      {
        property: "og:description",
        content:
          "Studios, appartements et colocations charges comprises, avec visites et dossiers en ligne.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "theme-color", content: "#f4efe6", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#161a26", media: "(prefers-color-scheme: dark)" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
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
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body className="min-h-dvh antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#contenu"
        className="sr-only z-[60] rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Aller au contenu
      </a>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
        <div className="glass-strong mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 rounded-full pl-3 pr-2.5 sm:pl-4 sm:pr-3">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
              <Home className="size-4" />
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight">
              nido<span className="text-primary">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full bg-foreground/[0.03] p-1 text-sm font-medium md:flex">
            <Link
              to="/"
              className="rounded-full px-4 py-1.5 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              Annonces
            </Link>
            <button
              type="button"
              onClick={openSearch}
              className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <Search className="size-3.5" />
              Rechercher
            </button>
            <Link
              to="/favoris"
              className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <Heart className="size-3.5" />
              Favoris
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Rechercher"
              className="glass-subtle grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground md:hidden"
            >
              <Search className="size-4" />
            </button>
            <ThemeToggle />
            <RequestsDrawer />
          </div>
        </div>
      </header>

      <main id="contenu" className="pb-28 md:pb-10">
        <Outlet />
      </main>

      <footer className="px-3 pb-28 sm:px-5 md:pb-6">
        <div className="glass-subtle mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 rounded-[1.75rem] px-6 py-5 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
          <p>
            <span className="font-display text-lg font-semibold text-foreground">nido</span>
            <span className="text-primary">.</span> — Démo de location & colocation.
          </p>
          <p className="text-xs">
            © 2026 Nido · Données fictives, favoris et demandes stockés sur votre appareil.
          </p>
        </div>
      </footer>

      <ScrollToTop />
      <MobileNav />
      <SearchDialog />
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
