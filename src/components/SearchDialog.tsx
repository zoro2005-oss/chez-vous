import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Home, MapPin, Search } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  filterListings,
  formatFcfa,
  listings,
  totalRent,
  typeLabels,
  type Filters,
} from "@/lib/listings";
import { parseNaturalSearch } from "@/lib/natural-search";
import { closeSearch, setSearchOpen, useSearchOpen } from "@/lib/search-store";

export function SearchDialog() {
  const open = useSearchOpen();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const parsed = useMemo(() => parseNaturalSearch(query), [query]);
  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return listings.slice(0, 6);
    const byFilters = filterListings(listings, parsed.filters);
    if (byFilters.length > 0) return byFilters.slice(0, 8);
    return filterListings(listings, { q }).slice(0, 8);
  }, [query, parsed.filters]);

  const goToListing = (id: string) => {
    closeSearch();
    navigate({ to: "/annonces/$id", params: { id } });
  };

  const applySearch = () => {
    const q = query.trim();
    closeSearch();
    if (!q) {
      navigate({ to: "/", hash: "annonces" });
      return;
    }
    const { filters } = parseNaturalSearch(q);
    const search: Filters = Object.keys(filters).length > 0 ? filters : { q };
    navigate({ to: "/", search, hash: "annonces", replace: false });
  };

  return (
    <Dialog open={open} onOpenChange={setSearchOpen}>
      <DialogContent className="glass-strong overflow-hidden rounded-[1.75rem] border-white/30 p-0 shadow-soft sm:max-w-xl dark:border-white/10">
        <DialogTitle className="sr-only">Rechercher un logement</DialogTitle>
        <DialogDescription className="sr-only">
          Recherchez un appartement, studio ou colocation par ville, budget ou mot-clé.
        </DialogDescription>
        <Command shouldFilter={false} className="bg-transparent">
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder="Rechercher une ville, un studio, un budget…"
            className="h-12"
          />
          <CommandList className="max-h-[min(60vh,24rem)] p-2">
            <CommandEmpty className="py-8 text-center text-sm text-muted-foreground">
              Aucun logement trouvé.
            </CommandEmpty>
            {query.trim() && (
              <CommandGroup heading="Recherche">
                <CommandItem
                  value={`search-${query}`}
                  onSelect={applySearch}
                  className="rounded-xl px-3 py-2.5"
                >
                  <Search className="size-4 text-primary" />
                  <span className="flex-1 truncate">Rechercher « {query.trim()} »</span>
                  {parsed.labels.length > 0 && (
                    <span className="hidden max-w-[45%] truncate text-xs text-muted-foreground sm:inline">
                      {parsed.labels.join(" · ")}
                    </span>
                  )}
                </CommandItem>
              </CommandGroup>
            )}
            <CommandGroup heading={query.trim() ? "Logements" : "Suggestions"}>
              {results.map((listing) => (
                <CommandItem
                  key={listing.id}
                  value={listing.id}
                  onSelect={() => goToListing(listing.id)}
                  className="rounded-xl px-3 py-2.5"
                >
                  <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Home className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{listing.title}</p>
                    <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="size-3 shrink-0" />
                      {listing.city} · {typeLabels[listing.type]}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-foreground">
                    {formatFcfa(totalRent(listing))}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
