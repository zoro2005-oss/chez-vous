import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { cities, filterListings, listings, typeLabels, type Filters } from "@/lib/listings";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Filters => {
    const out: Filters = {};
    const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
    const q = str(s["q"]), city = str(s["city"]), type = str(s["type"]), av = str(s["availableBy"]);
    if (q) out.q = q;
    if (city) out.city = city;
    if (type) out.type = type;
    if (av) out.availableBy = av;
    const b = Number(s["maxBudget"]);
    if (Number.isFinite(b) && b > 0) out.maxBudget = b;
    if (s["furnished"] === true || s["furnished"] === "true") out.furnished = true;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Nido — Location & colocation en France" },
      { name: "description", content: "Studios, appartements et chambres en colocation, loyers charges comprises. Demandez une visite et déposez votre dossier en ligne." },
      { property: "og:title", content: "Nido — Location & colocation en France" },
      { property: "og:description", content: "Trouvez votre prochain chez-vous : location et colocation, dossiers en ligne." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const selectCls = "h-11 w-full rounded-lg border border-input bg-card px-3 text-sm focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40";

function Index() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const results = filterListings(listings, search);
  const update = (patch: { [K in keyof Filters]?: Filters[K] | undefined }) =>
    navigate({ search: (prev) => {
      const next: Record<string, unknown> = { ...prev, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "" || next[k] === false) delete next[k];
      return next as Filters;
    }, replace: true, resetScroll: false });
  const active = Object.keys(search).length > 0;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-foreground">Location · Colocation</p>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Trouvez le lieu<br />où vous sentir <em className="text-primary">chez vous</em>.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Des logements vérifiés, des loyers affichés charges comprises et des colocs présentés en toute transparence. Visite et dossier en deux clics.
            </p>
            <div className="mt-8 flex gap-8 text-sm">
              <div><p className="font-display text-3xl font-semibold">{listings.length}</p><p className="text-muted-foreground">annonces actives</p></div>
              <div><p className="font-display text-3xl font-semibold">{cities.length}</p><p className="text-muted-foreground">villes</p></div>
              <div><p className="font-display text-3xl font-semibold">48 h</p><p className="text-muted-foreground">réponse moyenne</p></div>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <img src="/img/salon.jpg" alt="Séjour lumineux d'un appartement" width={1536} height={1024} fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
            <img src="/img/facade.jpg" alt="Façade d'immeuble" width={1024} height={1536} className="absolute -bottom-8 -left-8 w-40 rounded-2xl border-4 border-background object-cover shadow-soft" />
          </div>
        </div>
      </section>

      <section id="recherche" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border bg-card p-4 shadow-soft sm:p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><SlidersHorizontal className="size-4 text-primary" /> Rechercher un logement</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <label className="relative lg:col-span-2">
              <span className="sr-only">Recherche</span>
              <Search className="absolute left-3 top-3.5 size-4 text-muted-foreground" />
              <input value={search.q ?? ""} onChange={(e) => update({ q: e.target.value })} placeholder="Quartier, mot-clé…" className={selectCls + " pl-9"} />
            </label>
            <label>
              <span className="sr-only">Ville</span>
              <select aria-label="Ville" value={search.city ?? ""} onChange={(e) => update({ city: e.target.value })} className={selectCls}>
                <option value="">Toutes les villes</option>
                {cities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <select aria-label="Type de bien" value={search.type ?? ""} onChange={(e) => update({ type: e.target.value })} className={selectCls}>
              <option value="">Tous les types</option>
              {Object.entries(typeLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <select aria-label="Budget max" value={search.maxBudget ?? ""} onChange={(e) => update({ maxBudget: e.target.value ? Number(e.target.value) : undefined })} className={selectCls}>
              <option value="">Budget max</option>
              {[500, 700, 900, 1100, 1300, 1500].map((b) => <option key={b} value={b}>≤ {b} € CC</option>)}
            </select>
            <label className="flex flex-col">
              <span className="sr-only">Disponible avant le</span>
              <input type="date" aria-label="Disponible avant le" title="Disponible avant le" value={search.availableBy ?? ""} onChange={(e) => update({ availableBy: e.target.value })} className={selectCls} />
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="checkbox" checked={!!search.furnished} onChange={(e) => update({ furnished: e.target.checked })} className="size-4 accent-primary" /> Meublé uniquement
            </label>
            {active && (
              <Button variant="ghost" size="sm" onClick={() => navigate({ search: {}, replace: true, resetScroll: false })}>
                <X /> Réinitialiser
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h2 className="mb-6 font-display text-3xl font-semibold">
          {results.length} logement{results.length > 1 ? "s" : ""} disponible{results.length > 1 ? "s" : ""}
        </h2>
        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-12 text-center text-muted-foreground animate-in fade-in">
            Aucun logement ne correspond à ces critères. Essayez d'élargir votre budget ou votre secteur.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l, i) => (
              <div key={l.id} className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both" style={{ animationDelay: `${i * 60}ms` }}>
                <ListingCard listing={l} priority={i < 3} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
