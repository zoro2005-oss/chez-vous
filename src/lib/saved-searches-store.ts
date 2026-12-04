import { useSyncExternalStore } from "react";
import { filterListings, formatFcfa, typeLabels, type Filters, type Listing } from "./listings";

const KEY = "nido:saved-searches";
const listeners = new Set<() => void>();
let cache: SavedSearch[] | null = null;
const EMPTY: SavedSearch[] = [];

export interface SavedSearch {
  id: string;
  label: string;
  filters: Filters;
  knownIds: string[];
  createdAt: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFilters(value: unknown): value is Filters {
  if (!isRecord(value)) return false;
  const stringKeys = ["q", "city", "type", "availableBy", "sort"] as const;
  for (const key of stringKeys) {
    const current = value[key];
    if (current !== undefined && typeof current !== "string") return false;
  }
  if (value["maxBudget"] !== undefined && typeof value["maxBudget"] !== "number") return false;
  if (value["furnished"] !== undefined && typeof value["furnished"] !== "boolean") return false;
  return true;
}

function isSavedSearch(value: unknown): value is SavedSearch {
  if (!isRecord(value)) return false;
  return (
    typeof value["id"] === "string" &&
    typeof value["label"] === "string" &&
    typeof value["createdAt"] === "string" &&
    Array.isArray(value["knownIds"]) &&
    value["knownIds"].every((id) => typeof id === "string") &&
    isFilters(value["filters"])
  );
}

function read(): SavedSearch[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown;
    cache = Array.isArray(parsed) ? parsed.filter(isSavedSearch) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: SavedSearch[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Le stockage peut être indisponible (navigation privée) : l'état reste en mémoire.
  }
  listeners.forEach((listener) => listener());
}

export function saveSearch(input: { label: string; filters: Filters; knownIds: string[] }): string {
  const id = crypto.randomUUID();
  write([
    {
      id,
      label: input.label.trim() || "Recherche sans titre",
      filters: { ...input.filters },
      knownIds: [...new Set(input.knownIds)],
      createdAt: new Date().toISOString(),
    },
    ...read(),
  ]);
  return id;
}

export function removeSavedSearch(id: string) {
  write(read().filter((search) => search.id !== id));
}

export function markSearchSeen(id: string, knownIds: string[]) {
  write(
    read().map((search) =>
      search.id === id ? { ...search, knownIds: [...new Set(knownIds)] } : search,
    ),
  );
}

export function clearSavedSearches() {
  write([]);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSavedSearches() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function describeFilters(filters: Filters): string {
  const parts: string[] = [];
  if (filters.q) parts.push(`« ${filters.q} »`);
  if (filters.city) parts.push(filters.city);
  if (filters.type) {
    const typeLabel = Object.entries(typeLabels).find(([key]) => key === filters.type)?.[1];
    parts.push(typeLabel ?? filters.type);
  }
  if (filters.maxBudget) parts.push(`≤ ${formatFcfa(filters.maxBudget)} CC`);
  if (filters.availableBy) parts.push(`avant le ${filters.availableBy}`);
  if (filters.furnished) parts.push("meublé");
  return parts.length > 0 ? parts.join(" · ") : "Toutes les annonces";
}

/** Compte les annonces correspondantes absentes de l'instantané enregistré. */
export function countNewListings(search: SavedSearch, all: Listing[]): number {
  const seen = new Set(search.knownIds);
  return filterListings(all, search.filters).filter((listing) => !seen.has(listing.id)).length;
}

export function matchingIds(search: SavedSearch, all: Listing[]): string[] {
  return filterListings(all, search.filters).map((listing) => listing.id);
}
