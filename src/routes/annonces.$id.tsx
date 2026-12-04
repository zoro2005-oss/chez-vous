import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Bus,
  CalendarDays,
  Check,
  Heart,
  Layers,
  MapPin,
  Ruler,
  Sofa,
  Users,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VisitForm } from "@/components/VisitForm";
import { ApplicationForm } from "@/components/ApplicationForm";
import { CostSimulator } from "@/components/CostSimulator";
import { ListingAssistant } from "@/components/ListingAssistant";
import { toggleFavorite, useFavorites } from "@/lib/favorites-store";
import { formatDate, formatFcfa, getListing, totalRent, typeLabels } from "@/lib/listings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/annonces/$id")({
  loader: ({ params }) => {
    const listing = getListing(params.id);
    if (!listing) throw notFound();
    return { listing };
  },
  head: ({ loaderData }) => {
    const l = loaderData?.listing;
    if (!l)
      return {
        meta: [{ title: "Annonce introuvable — Nido" }, { name: "robots", content: "noindex" }],
      };
    const title = `${l.title} — ${formatFcfa(totalRent(l))} CC | Nido`;
    const desc = `${typeLabels[l.type]} ${l.surface} m² à ${l.city} (${l.district}), disponible le ${formatDate(l.availableFrom)}.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:image", content: l.images[0] },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: l.images[0] },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="glass rounded-[2rem] p-10">
        <h1 className="font-display text-4xl font-semibold">Annonce introuvable</h1>
        <p className="mt-2 text-muted-foreground">Ce logement n'est plus disponible.</p>
        <Link to="/" className="mt-6 inline-block font-semibold text-primary">
          ← Retour aux annonces
        </Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="glass rounded-[2rem] p-10">
        <h1 className="font-display text-3xl font-semibold">Impossible d'afficher cette annonce</h1>
        <Link to="/" className="mt-6 inline-block font-semibold text-primary">
          ← Retour aux annonces
        </Link>
      </div>
    </div>
  ),
  component: ListingPage,
});

function ListingPage() {
  const { listing: l } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const favorites = useFavorites();
  const favorite = favorites.includes(l.id);
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(l.address)}&z=15&output=embed`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    name: l.title,
    description: l.description,
    numberOfRooms: l.rooms,
    floorSize: { "@type": "QuantitativeValue", value: l.surface, unitCode: "MTK" },
    address: {
      "@type": "PostalAddress",
      streetAddress: l.address,
      addressLocality: l.city,
      addressCountry: "FR",
    },
    offers: {
      "@type": "Offer",
      price: totalRent(l),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-3 pb-16 pt-5 sm:px-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        to="/"
        className="glass-subtle mb-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Toutes les annonces
      </Link>

      {/* Galerie */}
      <div className="grid gap-3 lg:grid-cols-[3fr_1fr]">
        <div className="glass overflow-hidden rounded-[2rem] p-2">
          <div className="aspect-[3/2] overflow-hidden rounded-[1.5rem] bg-muted lg:aspect-auto lg:h-full lg:min-h-[28rem]">
            <img
              key={active}
              src={l.images[active]}
              alt={`${l.title} – photo ${active + 1}`}
              width={1536}
              height={1024}
              fetchPriority="high"
              className="size-full object-cover animate-in fade-in duration-500"
            />
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {l.images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Voir la photo ${i + 1}`}
              className={cn(
                "shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300",
                i === active
                  ? "border-primary shadow-lg shadow-primary/20"
                  : "border-white/40 opacity-65 hover:opacity-100 dark:border-white/10",
              )}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-28 object-cover lg:w-full"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0 space-y-5">
          <header className="glass rounded-[2rem] p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                    {typeLabels[l.type]}
                  </span>
                  {l.furnished && (
                    <span className="rounded-full bg-secondary/60 px-3 py-1 text-xs font-semibold text-secondary-foreground">
                      Meublé
                    </span>
                  )}
                </div>
                <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                  {l.title}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="size-4" />
                  {l.address}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(l.id)}
                aria-pressed={favorite}
                aria-label={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-300 hover:scale-105",
                  favorite
                    ? "border-primary/30 bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "glass-subtle text-foreground hover:bg-foreground/5",
                )}
              >
                <Heart className={cn("size-5", favorite && "fill-current")} />
              </button>
            </div>
          </header>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Ruler, label: "Surface", value: `${l.surface} m²` },
              {
                icon: l.type === "colocation" ? Users : Layers,
                label: l.type === "colocation" ? "Colocataires" : "Pièces",
                value: String(l.rooms),
              },
              { icon: Sofa, label: "Ameublement", value: l.furnished ? "Meublé" : "Vide" },
              { icon: CalendarDays, label: "Disponible", value: formatDate(l.availableFrom) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="glass-subtle rounded-2xl p-4">
                <span className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary">
                  <Icon className="size-4" />
                </span>
                <p className="mt-2.5 text-xs text-muted-foreground">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <section className="glass rounded-[2rem] p-5 sm:p-7">
            <h2 className="font-display text-2xl font-semibold">Description</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{l.description}</p>
            <p className="mt-2 text-sm text-muted-foreground">{l.floor}</p>
          </section>

          <section className="glass rounded-[2rem] p-5 sm:p-7">
            <h2 className="font-display text-2xl font-semibold">Équipements</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {l.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </section>

          {l.roommates && (
            <section className="glass rounded-[2rem] p-5 sm:p-7">
              <h2 className="font-display text-2xl font-semibold">Vos futurs colocs</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {l.roommates.map((r) => (
                  <div key={r.name} className="glass-subtle flex gap-3 rounded-2xl p-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary font-display text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/20">
                      {r.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {r.name}, {r.age} ans
                      </p>
                      <p className="text-sm text-primary">{r.occupation}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{r.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="glass rounded-[2rem] p-5 sm:p-7">
            <h2 className="font-display text-2xl font-semibold">Localisation</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {l.transport.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Bus className="size-4 text-primary" />
                  {t}
                </li>
              ))}
            </ul>
            <iframe
              title={`Carte – ${l.address}`}
              src={mapSrc}
              loading="lazy"
              className="mt-4 h-72 w-full rounded-2xl border border-white/30 dark:border-white/10"
            />
          </section>

          <ListingAssistant listing={l} />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="glass-strong rounded-[2rem] p-6">
            <p className="font-display text-4xl font-semibold tracking-tight">
              {formatFcfa(totalRent(l))}
              <span className="text-base font-normal tracking-normal text-muted-foreground">
                {" "}
                /mois
              </span>
            </p>
            <p className="text-sm text-muted-foreground">charges comprises</p>
            <dl className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm">
              {[
                ["Loyer hors charges", formatFcfa(l.rent)],
                ["Charges (provision)", formatFcfa(l.charges)],
                ["Dépôt de garantie", formatFcfa(l.deposit)],
                ["Frais d'agence", l.fees ? formatFcfa(l.fees) : "Aucun"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
              <div className="flex justify-between border-t border-border/60 pt-2 font-semibold">
                <dt>À prévoir à l'entrée</dt>
                <dd>{formatFcfa(totalRent(l) + l.deposit + l.fees)}</dd>
              </div>
            </dl>
          </div>

          <CostSimulator listing={l} />

          <div className="glass-strong rounded-[2rem] p-5 sm:p-6">
            <Tabs defaultValue="visite">
              <TabsList className="mb-5 grid h-11 w-full grid-cols-2 rounded-full bg-foreground/5 p-1 text-xs sm:text-sm">
                <TabsTrigger
                  value="visite"
                  className="rounded-full data-[state=active]:bg-card data-[state=active]:shadow-md"
                >
                  Demander une visite
                </TabsTrigger>
                <TabsTrigger
                  value="dossier"
                  className="rounded-full data-[state=active]:bg-card data-[state=active]:shadow-md"
                >
                  Déposer un dossier
                </TabsTrigger>
              </TabsList>
              <TabsContent value="visite">
                <VisitForm listing={l} />
              </TabsContent>
              <TabsContent value="dossier">
                <ApplicationForm listing={l} />
              </TabsContent>
            </Tabs>
          </div>
        </aside>
      </div>
    </div>
  );
}
