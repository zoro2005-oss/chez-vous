import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Home, Inbox, Search, type LucideIcon } from "lucide-react";
import { useFavorites } from "@/lib/favorites-store";
import { useRequests } from "@/lib/requests-store";
import { openSearch, useSearchOpen } from "@/lib/search-store";
import { cn } from "@/lib/utils";

type Item = {
  label: string;
  icon: LucideIcon;
  to: "/" | "/favoris" | "/demandes";
  count?: number;
};

export function MobileNav() {
  const favorites = useFavorites();
  const requests = useRequests();
  const location = useRouterState({ select: (state) => state.location });
  const searchOpen = useSearchOpen();

  const items: Item[] = [
    { label: "Accueil", icon: Home, to: "/" },
    { label: "Favoris", icon: Heart, to: "/favoris", count: favorites.length },
    { label: "Demandes", icon: Inbox, to: "/demandes", count: requests.length },
  ];

  const isActive = (item: Item) => {
    if (item.to === "/") return location.pathname === "/" && !location.hash && !searchOpen;
    return location.pathname === item.to;
  };

  return (
    <nav className="fixed inset-x-3 bottom-3 z-50 md:hidden" aria-label="Navigation mobile">
      <div className="glass-strong mx-auto flex max-w-md items-center justify-around rounded-[1.75rem] px-2 py-2">
        {items.slice(0, 1).map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={cn(
                "relative flex min-w-16 flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[10px] font-semibold transition-colors",
                active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
              )}
            >
              <Icon className="size-5" />
              {item.label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={openSearch}
          className={cn(
            "relative flex min-w-16 flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[10px] font-semibold transition-colors",
            searchOpen
              ? "bg-primary/15 text-primary"
              : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
          )}
        >
          <Search className="size-5" />
          Recherche
        </button>
        {items.slice(1).map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={cn(
                "relative flex min-w-16 flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[10px] font-semibold transition-colors",
                active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
              )}
            >
              <Icon className={cn("size-5", active && item.icon === Heart && "fill-current")} />
              {item.label}
              {!!item.count && item.count > 0 && (
                <span className="absolute right-2 top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                  {item.count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
