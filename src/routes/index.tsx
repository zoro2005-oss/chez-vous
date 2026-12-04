import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  MapPin,
  MousePointerClick,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  cities,
  filterListings,
  formatFcfa,
  isSortKey,
  listings,
  sortLabels,
  sortListings,
  totalRent,
  typeLabels,
  type Filters,
} from "@/lib/listings";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Filters => {
    const out: Filters = {};
    const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
    const q = str(s["q"]),
      city = str(s["city"]),
      type = str(s["type"]),
      av = str(s["availableBy"]);
    if (q) out.q = q;
    if (city) out.city = city;
    if (type) out.type = type;
    if (av) out.availableBy = av;
    if (isSortKey(s["sort"])) out.sort = s["sort"];
    const b = Number(s["maxBudget"]);
    if (Number.isFinite(b) && b > 0) out.maxBudget = b;
    if (s["furnished"] === true || s["furnished"] === "true") out.furnished = true;
    const p = Number(s["page"]);
    if (Number.isInteger(p) && p > 0) out.page = p;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Nido — Location & colocation en France" },
      {
        name: "description",
        content:
          "Studios, appartements et chambres en colocation, loyers charges comprises. Demandez une visite et déposez votre dossier en ligne.",
      },
      { property: "og:title", content: "Nido — Location & colocation en France" },
      {
        property: "og:description",
        content: "Trouvez votre prochain chez-vous : location et colocation, dossiers en ligne.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const fieldCls = "field text-sm focus-visible:outline-hidden";
const PAGE_SIZE = 6;

const averageRent = Math.round(
  listings.reduce((sum, l) => sum + totalRent(l), 0) / listings.length,
);

function Index() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const results = sortListings(filterListings(listings, search), search.sort);
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, search.page ?? 1), totalPages);
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  useEffect(() => {
    if (search.page !== undefined && search.page !== page) {
      navigate({ search: { ...search, page }, replace: true, resetScroll: false });
    }
  }, [navigate, page, search]);

  const update = (patch: { [K in keyof Filters]?: Filters[K] | undefined }) =>
    navigate({
      search: (prev) => {
        const next: Record<string, unknown> = { ...prev, ...patch };
        const nextPage = patch.page ?? 1;
        if (nextPage > 1) next["page"] = nextPage;
        else delete next["page"];
        for (const k of Object.keys(next))
          if (next[k] === undefined || next[k] === "" || next[k] === false) delete next[k];
        return next as Filters;
      },
      replace: true,
      resetScroll: false,
    });
  const goToPage = (next: number) => update({ page: next });
  const active = Object.keys(search).some((key) => key !== "page");

  return (
    <>
      <section className="px-3 pt-4 sm:px-5 sm:pt-6">
        <div className="glass relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] p-5 sm:p-8 lg:p-12">
          <div className="pointer-events-none absolute -left-24 -top-32 size-80 rounded-full bg-primary/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 right-0 size-96 rounded-full bg-secondary/40 blur-3xl dark:bg-secondary/30" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <p className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">
                <Sparkles className="size-3.5 text-primary" />
                Location · Colocation
              </p>
              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Trouvez le lieu
                <br />
                où vous sentir{" "}
                <span className="bg-gradient-to-r from-primary to-secondary-foreground bg-clip-text text-transparent">
                  chez vous
                </span>
                .
              </h1>
              <p className="mt-5 max-w-lg text-base text-muted-foreground sm:text-lg">
                Des logements vérifiés, des loyers affichés charges comprises et des colocs
                présentés en toute transparence. Visite et dossier en deux clics.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <a href="#annonces">
                    Explorer les annonces <ArrowRight />
                  </a>
                </Button>
              </div>

              <div className="mt-8 grid max-w-md grid-cols-3 gap-2">
                {[
                  { value: listings.length, label: "annonces" },
                  { value: cities.length, label: "villes" },
                  { value: "48 h", label: "réponse" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="glass-subtle rounded-2xl px-3 py-3 text-center sm:text-left"
                  >
                    <p className="font-display text-2xl font-semibold tracking-tight">{s.value}</p>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="glass rounded-[2rem] p-2 shadow-soft">
                <img
                  src="/img/salon.jpg"
                  alt="Séjour lumineux d'un appartement"
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                  className="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
                />
              </div>
              <div className="glass-strong absolute -bottom-7 -left-3 hidden w-40 rounded-3xl p-2 animate-float sm:block">
                <img
                  src="/img/facade.jpg"
                  alt="Façade d'immeuble"
                  width={1024}
                  height={1536}
                  className="aspect-[3/4] w-full rounded-[1.1rem] object-cover"
                />
              </div>
              <div className="glass-strong absolute -right-2 top-6 rounded-2xl px-4 py-3 text-right">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Loyer moyen
                </p>
                <p className="font-display text-xl font-semibold">
                  {formatFcfa(averageRent)}
                  <span className="text-xs font-normal text-muted-foreground"> /mois</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="recherche" className="mx-auto max-w-7xl scroll-mt-24 px-3 pt-6 sm:px-5">
        <div className="glass-strong rounded-[2rem] p-3 sm:p-4">
          <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr_1fr_auto]">
            <label className="relative">
              <span className="sr-only">Ville</span>
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-primary" />
              <select
                aria-label="Ville"
                value={search.city ?? ""}
                onChange={(e) => update({ city: e.target.value })}
                className={fieldCls + " pl-10"}
              >
                <option value="">Toutes les villes</option>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <select
              aria-label="Type de bien"
              value={search.type ?? ""}
              onChange={(e) => update({ type: e.target.value })}
              className={fieldCls}
            >
              <option value="">Tous les types</option>
              {Object.entries(typeLabels).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            <select
              aria-label="Budget max"
              value={search.maxBudget ?? ""}
              onChange={(e) =>
                update({ maxBudget: e.target.value ? Number(e.target.value) : undefined })
              }
              className={fieldCls}
            >
              <option value="">Tous les budgets</option>
              {[300000, 450000, 600000, 750000, 900000, 1100000].map((b) => (
                <option key={b} value={b}>
                  ≤ {formatFcfa(b)} CC
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              {active && (
                <Button
                  variant="ghost"
                  className="h-12 shrink-0"
                  onClick={() => navigate({ search: {}, replace: true, resetScroll: false })}
                >
                  <RotateCcw /> Réinitialiser
                </Button>
              )}
              <Button asChild className="h-12 flex-1 sm:flex-none">
                <a href="#annonces">
                  <Search /> Voir les annonces
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="annonces" className="mx-auto max-w-7xl scroll-mt-24 px-3 pb-16 pt-8 sm:px-5">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Sélection
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
              {results.length} logement{results.length > 1 ? "s" : ""} disponible
              {results.length > 1 ? "s" : ""}
            </h2>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 text-xs text-muted-foreground sm:w-auto">
            <label className="relative w-full sm:w-auto">
              <span className="sr-only">Trier les annonces</span>
              <select
                aria-label="Trier les annonces"
                value={search.sort ?? "recommande"}
                onChange={(e) =>
                  update({ sort: isSortKey(e.target.value) ? e.target.value : undefined })
                }
                className="field h-10 w-full cursor-pointer pr-8 text-xs font-semibold sm:w-auto sm:min-w-[12rem]"
              >
                {Object.entries(sortLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <span className="glass-subtle hidden items-center gap-1.5 rounded-full px-3 py-1.5 sm:inline-flex">
              <ShieldCheck className="size-3.5 text-primary" /> Annonces vérifiées
            </span>
            <span className="glass-subtle hidden items-center gap-1.5 rounded-full px-3 py-1.5 md:inline-flex">
              <Clock className="size-3.5 text-primary" /> Réponse 48 h
            </span>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="glass rounded-[2rem] p-12 text-center text-muted-foreground animate-in fade-in">
            Aucun logement ne correspond à ces critères. Essayez d'élargir votre budget ou votre
            secteur.
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((l, i) => (
                <div
                  key={l.id}
                  className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <ListingCard listing={l} priority={i < 3 && page === 1} />
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <nav
                className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
                aria-label="Pagination des annonces"
              >
                <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:contents">
                  <button
                    type="button"
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 1}
                    className="glass-subtle inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5 disabled:pointer-events-none disabled:opacity-40"
                  >
                    <ChevronLeft className="size-4" />{" "}
                    <span className="hidden sm:inline">Précédent</span>
                    <span className="sm:hidden">Préc.</span>
                  </button>
                  <p className="text-sm font-medium text-muted-foreground sm:hidden">
                    Page {page} / {totalPages}
                  </p>
                  <button
                    type="button"
                    onClick={() => goToPage(page + 1)}
                    disabled={page === totalPages}
                    className="glass-subtle inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5 disabled:pointer-events-none disabled:opacity-40 sm:hidden"
                  >
                    Suiv. <ChevronRight className="size-4" />
                  </button>
                </div>
                <div className="flex w-full items-center justify-center gap-1.5 overflow-x-auto px-1 pb-1 sm:w-auto sm:overflow-visible sm:p-0">
                  {pages.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goToPage(p)}
                      aria-current={p === page ? "page" : undefined}
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors",
                        p === page
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                          : "glass-subtle text-foreground hover:bg-foreground/5",
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                  className="glass-subtle hidden h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5 disabled:pointer-events-none disabled:opacity-40 sm:inline-flex"
                >
                  Suivant <ChevronRight className="size-4" />
                </button>
              </nav>
            )}
          </>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-16 sm:px-5">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass rounded-[2rem] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Comment ça marche
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
              Votre prochain chez-vous en 3 étapes
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: MousePointerClick,
                  title: "Explorez",
                  text: "Filtrez par ville, budget, type et disponibilité.",
                },
                {
                  icon: CalendarCheck,
                  title: "Visitez",
                  text: "Choisissez une date et un créneau qui vous conviennent.",
                },
                {
                  icon: FileCheck2,
                  title: "Candidatez",
                  text: "Déposez votre dossier en quelques secondes.",
                },
              ].map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="glass-subtle rounded-2xl p-4">
                  <div className="flex items-center gap-2">
                    <span className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>
                  </div>
                  <p className="mt-3 font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[2rem] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Questions fréquentes
            </h2>
            <div className="mt-4 space-y-2">
              {[
                {
                  q: "Mes demandes sont-elles vraiment envoyées ?",
                  a: "Non. Cette démo est 100 % front-end : visites, dossiers et favoris restent dans le stockage de votre navigateur.",
                },
                {
                  q: "Puis-je retrouver mes favoris plus tard ?",
                  a: "Oui, tant que vous utilisez le même appareil et le même navigateur. Aucun compte n'est nécessaire.",
                },
                {
                  q: "Comment supprimer mes données ?",
                  a: "Depuis « Mes demandes » ou « Mes favoris », utilisez les boutons d'effacement. Tout est supprimé de cet appareil.",
                },
              ].map((item) => (
                <details key={item.q} className="glass-subtle group rounded-2xl px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown className="size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
