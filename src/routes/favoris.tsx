import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Heart, Sparkles } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { clearFavorites, useFavorites } from "@/lib/favorites-store";
import { listings } from "@/lib/listings";
import { toast } from "sonner";

export const Route = createFileRoute("/favoris")({
  head: () => ({
    meta: [
      { title: "Mes favoris — Nido" },
      {
        name: "description",
        content: "Retrouvez les logements que vous avez enregistrés sur cet appareil.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const favorites = useFavorites();
  const saved = listings.filter((listing) => favorites.includes(listing.id));

  return (
    <div className="mx-auto max-w-7xl px-3 pb-16 pt-5 sm:px-5">
      <Link
        to="/"
        className="glass-subtle mb-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Toutes les annonces
      </Link>

      <div className="glass mb-6 flex flex-wrap items-end justify-between gap-4 rounded-[2rem] p-6 sm:p-8">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Heart className="size-3.5 fill-current" /> Vos coups de cœur
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Mes favoris
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {saved.length} logement{saved.length > 1 ? "s" : ""} enregistré
            {saved.length > 1 ? "s" : ""} sur cet appareil.
          </p>
        </div>
        {saved.length > 0 && (
          <Button
            variant="outline"
            onClick={() => {
              clearFavorites();
              toast("Favoris effacés");
            }}
          >
            Tout retirer
          </Button>
        )}
      </div>

      {saved.length === 0 ? (
        <div className="glass grid place-items-center gap-3 rounded-[2rem] px-6 py-16 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
            <Heart className="size-7" />
          </span>
          <h2 className="font-display text-2xl font-semibold">Aucun favori pour l'instant</h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Parcourez les annonces et touchez le cœur pour garder vos logements préférés sous la
            main.
          </p>
          <Button asChild className="mt-2">
            <Link to="/">
              <Sparkles /> Découvrir les annonces
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((listing, index) => (
            <div
              key={listing.id}
              className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <ListingCard listing={listing} priority={index < 3} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
