import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BedDouble, CalendarDays, Heart, MapPin, Ruler, Users } from "lucide-react";
import { useFavorites, toggleFavorite } from "@/lib/favorites-store";
import { formatDate, formatFcfa, totalRent, typeLabels, type Listing } from "@/lib/listings";
import { cn } from "@/lib/utils";

export function ListingCard({ listing, priority }: { listing: Listing; priority?: boolean }) {
  const favorites = useFavorites();
  const favorite = favorites.includes(listing.id);

  return (
    <div className="glass glass-hover group relative overflow-hidden rounded-[1.75rem] p-2">
      <Link to="/annonces/$id" params={{ id: listing.id }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-muted">
          <img
            src={listing.images[0]}
            alt={listing.title}
            width={1536}
            height={1024}
            loading={priority ? "eager" : "lazy"}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/10" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/30 bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              {typeLabels[listing.type]}
            </span>
            {listing.furnished && (
              <span className="rounded-full border border-white/30 bg-primary/85 px-2.5 py-1 text-[11px] font-semibold text-primary-foreground backdrop-blur-md">
                Meublé
              </span>
            )}
          </div>

          <span className="absolute inset-x-3 bottom-3 inline-flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            <CalendarDays className="size-3 shrink-0" />
            <span className="truncate">Disponible le {formatDate(listing.availableFrom)}</span>
          </span>
        </div>

        <div className="space-y-3 p-3 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div className="min-w-0">
              <h3 className="line-clamp-2 font-semibold tracking-tight sm:truncate">
                {listing.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" />
                <span className="truncate">
                  {listing.city} · {listing.district}
                </span>
              </p>
            </div>
            <p className="shrink-0 font-display text-xl font-semibold tracking-tight sm:text-right">
              {formatFcfa(totalRent(listing))}
              <span className="block text-[11px] font-normal tracking-normal text-muted-foreground">
                /mois CC
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Ruler className="size-3.5" />
              {listing.surface} m²
            </span>
            {listing.type === "colocation" ? (
              <span className="flex items-center gap-1">
                <Users className="size-3.5" />
                Coloc à {listing.rooms}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <BedDouble className="size-3.5" />
                {listing.rooms} pièce{listing.rooms > 1 ? "s" : ""}
              </span>
            )}
            <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary transition-transform duration-300 group-hover:translate-x-0.5">
              Voir <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(listing.id)}
        aria-pressed={favorite}
        aria-label={
          favorite ? `Retirer ${listing.title} des favoris` : `Ajouter ${listing.title} aux favoris`
        }
        className={cn(
          "absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-105",
          favorite
            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
            : "bg-black/25 text-white hover:bg-black/40",
        )}
      >
        <Heart className={cn("size-4 transition-transform", favorite && "fill-current")} />
      </button>
    </div>
  );
}
