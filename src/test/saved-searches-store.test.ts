import { beforeEach, describe, expect, it, vi } from "vitest";
import { fcfaFromEur, formatFcfa, listings, type Filters } from "@/lib/listings";
import type { SavedSearch } from "@/lib/saved-searches-store";

function readStored(): SavedSearch[] {
  return JSON.parse(localStorage.getItem("nido:saved-searches") ?? "[]") as SavedSearch[];
}

beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
});

describe("saved searches store", () => {
  it("enregistre une recherche avec ses annonces connues", async () => {
    const { saveSearch } = await import("@/lib/saved-searches-store");
    const filters: Filters = { city: "Paris" };
    saveSearch({
      label: "Paris",
      filters,
      knownIds: ["studio-marais-paris"],
    });

    const stored = readStored();
    expect(stored).toHaveLength(1);
    expect(stored[0]?.label).toBe("Paris");
    expect(stored[0]?.filters.city).toBe("Paris");
    expect(stored[0]?.knownIds).toEqual(["studio-marais-paris"]);
  });

  it("compte les nouvelles annonces correspondantes", async () => {
    const { saveSearch, countNewListings } = await import("@/lib/saved-searches-store");
    saveSearch({
      label: "Paris",
      filters: { city: "Paris" },
      knownIds: ["studio-marais-paris"],
    });

    const [search] = readStored();
    if (!search) throw new Error("recherche manquante");
    expect(countNewListings(search, listings)).toBe(1);
  });

  it("remet le compteur à zéro après marquage comme vu", async () => {
    const { saveSearch, markSearchSeen, matchingIds, countNewListings } =
      await import("@/lib/saved-searches-store");
    const id = saveSearch({
      label: "Paris",
      filters: { city: "Paris" },
      knownIds: ["studio-marais-paris"],
    });
    const [search] = readStored();
    if (!search) throw new Error("recherche manquante");

    markSearchSeen(id, matchingIds(search, listings));

    const [updated] = readStored();
    if (!updated) throw new Error("recherche mise à jour manquante");
    expect(countNewListings(updated, listings)).toBe(0);
  });

  it("supprime une recherche et permet de tout effacer", async () => {
    const { saveSearch, removeSavedSearch, clearSavedSearches } =
      await import("@/lib/saved-searches-store");
    const first = saveSearch({ label: "A", filters: { city: "Paris" }, knownIds: [] });
    saveSearch({ label: "B", filters: { city: "Lyon" }, knownIds: [] });

    removeSavedSearch(first);
    expect(readStored()).toHaveLength(1);

    clearSavedSearches();
    expect(readStored()).toHaveLength(0);
  });

  it("ignore les entrées corrompues du stockage", async () => {
    localStorage.setItem(
      "nido:saved-searches",
      JSON.stringify([
        { id: 1, label: "invalide" },
        { id: "ok", label: "Valide", filters: {}, knownIds: [], createdAt: "2026-01-01" },
      ]),
    );
    const { saveSearch } = await import("@/lib/saved-searches-store");
    saveSearch({ label: "Nouvelle", filters: {}, knownIds: [] });

    expect(readStored()).toHaveLength(2);
  });

  it("décrit les filtres pour l'affichage", async () => {
    const { describeFilters } = await import("@/lib/saved-searches-store");
    expect(describeFilters({})).toBe("Toutes les annonces");
    expect(
      describeFilters({
        city: "Paris",
        type: "studio",
        maxBudget: fcfaFromEur(900),
        furnished: true,
      }),
    ).toContain(`Paris · Studio · ≤ ${formatFcfa(fcfaFromEur(900))} CC · meublé`);
  });
});
