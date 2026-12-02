import { Link } from "@tanstack/react-router";
import { BedDouble, MapPin, Ruler, Users } from "lucide-react";
import { euro, formatDate, totalRent, typeLabels, type Listing } from "@/lib/listings";

export function ListingCard({ listing, priority }: { listing: Listing; priority?: boolean }) {
  return (
    <Link
      to="/annonces/$id"
      params={{ id: listing.id }}
      className="group block overflow-hidden rounded-2xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={listing.images[0]}
          alt={listing.title}
          width={1536}
          height={1024}
          loading={priority ? "eager" : "lazy"}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">{typeLabels[listing.type]}</span>
          {listing.furnished && <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">Meublé</span>}
        </div>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-display text-2xl font-semibold">{euro(totalRent(listing))}<span className="text-sm font-normal text-muted-foreground"> /mois CC</span></p>
        </div>
        <h3 className="truncate font-semibold">{listing.title}</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3.5 shrink-0" /> <span className="truncate">{listing.city} · {listing.district}</span></p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><Ruler className="size-3.5" />{listing.surface} m²</span>
          {listing.type === "colocation" ? (
            <span className="flex items-center gap-1"><Users className="size-3.5" />Coloc à {listing.rooms}</span>
          ) : (
            <span className="flex items-center gap-1"><BedDouble className="size-3.5" />{listing.rooms} pièce{listing.rooms > 1 ? "s" : ""}</span>
          )}
        </div>
        <p className="text-xs font-medium text-primary">Disponible le {formatDate(listing.availableFrom)}</p>
      </div>
    </Link>
  );
}
