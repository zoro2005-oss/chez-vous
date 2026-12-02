import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bus, CalendarDays, Check, Layers, MapPin, Ruler, Sofa, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VisitForm } from "@/components/VisitForm";
import { ApplicationForm } from "@/components/ApplicationForm";
import { euro, formatDate, getListing, totalRent, typeLabels } from "@/lib/listings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/annonces/$id")({
  loader: ({ params }) => {
    const listing = getListing(params.id);
    if (!listing) throw notFound();
    return { listing };
  },
  head: ({ loaderData }) => {
    const l = loaderData?.listing;
    if (!l) return { meta: [{ title: "Annonce introuvable — Nido" }, { name: "robots", content: "noindex" }] };
    const title = `${l.title} — ${euro(totalRent(l))} CC | Nido`;
    const desc = `${typeLabels[l.type]} ${l.surface} m² à ${l.city} (${l.district}), disponible le ${formatDate(l.availableFrom)}.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold">Annonce introuvable</h1>
      <p className="mt-2 text-muted-foreground">Ce logement n'est plus disponible.</p>
      <Link to="/" className="mt-6 inline-block font-semibold text-primary">← Retour aux annonces</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Impossible d'afficher cette annonce</h1>
      <Link to="/" className="mt-6 inline-block font-semibold text-primary">← Retour aux annonces</Link>
    </div>
  ),
  component: ListingPage,
});

function ListingPage() {
  const { listing: l } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(l.address)}&z=15&output=embed`;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Toutes les annonces
      </Link>

      {/* Galerie */}
      <div className="grid gap-3 lg:grid-cols-[3fr_1fr]">
        <div className="aspect-[3/2] overflow-hidden rounded-3xl bg-muted lg:aspect-auto">
          <img key={active} src={l.images[active]} alt={`${l.title} – photo ${active + 1}`} width={1536} height={1024} fetchPriority="high" className="size-full object-cover animate-in fade-in duration-500" />
        </div>
        <div className="flex gap-3 overflow-x-auto lg:flex-col">
          {l.images.map((src, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Voir la photo ${i + 1}`} className={cn("shrink-0 overflow-hidden rounded-xl ring-offset-2 ring-offset-background transition", i === active ? "ring-3 ring-primary" : "opacity-70 hover:opacity-100")}>
              <img src={src} alt="" loading="lazy" className="aspect-[3/2] w-28 object-cover lg:w-full" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0 space-y-10">
          <header>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{typeLabels[l.type]}</span>
              {l.furnished && <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Meublé</span>}
            </div>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{l.title}</h1>
            <p className="mt-2 flex items-center gap-1 text-muted-foreground"><MapPin className="size-4" />{l.address}</p>
          </header>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Ruler, label: "Surface", value: `${l.surface} m²` },
              { icon: l.type === "colocation" ? Users : Layers, label: l.type === "colocation" ? "Colocataires" : "Pièces", value: String(l.rooms) },
              { icon: Sofa, label: "Ameublement", value: l.furnished ? "Meublé" : "Vide" },
              { icon: CalendarDays, label: "Disponible", value: formatDate(l.availableFrom) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border bg-card p-4">
                <Icon className="size-5 text-primary" />
                <p className="mt-2 text-xs text-muted-foreground">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <section>
            <h2 className="font-display text-2xl font-semibold">Description</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{l.description}</p>
            <p className="mt-2 text-sm text-muted-foreground">{l.floor}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold">Équipements</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {l.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2"><Check className="size-4 text-primary" />{a}</li>
              ))}
            </ul>
          </section>

          {l.roommates && (
            <section>
              <h2 className="font-display text-2xl font-semibold">Vos futurs colocs</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {l.roommates.map((r) => (
                  <div key={r.name} className="flex gap-3 rounded-2xl border bg-card p-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-display text-lg font-semibold text-accent-foreground">{r.name[0]}</div>
                    <div className="min-w-0">
                      <p className="font-semibold">{r.name}, {r.age} ans</p>
                      <p className="text-sm text-primary">{r.occupation}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{r.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="font-display text-2xl font-semibold">Localisation</h2>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              {l.transport.map((t) => <li key={t} className="flex items-center gap-2"><Bus className="size-4 text-primary" />{t}</li>)}
            </ul>
            <iframe title={`Carte – ${l.address}`} src={mapSrc} loading="lazy" className="mt-4 h-72 w-full rounded-2xl border" />
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border bg-card p-6 shadow-soft">
            <p className="font-display text-4xl font-semibold">{euro(totalRent(l))}<span className="text-base font-normal text-muted-foreground"> /mois</span></p>
            <p className="text-sm text-muted-foreground">charges comprises</p>
            <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
              {[
                ["Loyer hors charges", euro(l.rent)],
                ["Charges (provision)", euro(l.charges)],
                ["Dépôt de garantie", euro(l.deposit)],
                ["Frais d'agence", l.fees ? euro(l.fees) : "Aucun"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
              ))}
              <div className="flex justify-between border-t pt-2 font-semibold"><dt>À prévoir à l'entrée</dt><dd>{euro(totalRent(l) + l.deposit + l.fees)}</dd></div>
            </dl>
          </div>

          <div className="rounded-3xl border bg-card p-6 shadow-soft">
            <Tabs defaultValue="visite">
              <TabsList className="mb-5 grid w-full grid-cols-2">
                <TabsTrigger value="visite">Demander une visite</TabsTrigger>
                <TabsTrigger value="dossier">Déposer un dossier</TabsTrigger>
              </TabsList>
              <TabsContent value="visite"><VisitForm listing={l} /></TabsContent>
              <TabsContent value="dossier"><ApplicationForm listing={l} /></TabsContent>
            </Tabs>
          </div>
        </aside>
      </div>
    </div>
  );
}
