import { describe, expect, it } from "vitest";
import { fcfaFromEur } from "@/lib/listings";
import { normalizeText, parseNaturalSearch } from "@/lib/natural-search";

const TODAY = "2026-12-03";

describe("normalizeText", () => {
  it("retire les accents et normalise les espaces", () => {
    expect(normalizeText("  ÉTUDIANT à Nîmes  ")).toBe("etudiant a nimes");
  });
});

describe("parseNaturalSearch", () => {
  it("détecte ville, type, budget et meublé", () => {
    const result = parseNaturalSearch("studio meublé à Paris moins de 590000 FCFA", TODAY);
    expect(result.filters).toMatchObject({
      city: "Paris",
      type: "studio",
      maxBudget: 590000,
      furnished: true,
    });
    expect(result.filters.q).toBeUndefined();
  });

  it("convertit encore un budget saisi en euros", () => {
    const result = parseNaturalSearch("studio à Paris moins de 900 €", TODAY);
    expect(result.filters.maxBudget).toBe(fcfaFromEur(900));
  });

  it("détecte une colocation et une ville", () => {
    const result = parseNaturalSearch("colocation à Bordeaux", TODAY);
    expect(result.filters).toEqual({ city: "Bordeaux", type: "colocation" });
  });

  it("détecte un appartement et une disponibilité avant mars", () => {
    const result = parseNaturalSearch("appartement disponible avant mars", TODAY);
    expect(result.filters.type).toBe("appartement");
    expect(result.filters.availableBy).toBe("2027-03-31");
  });

  it("détecte un budget seul avec une ville", () => {
    const result = parseNaturalSearch("moins de 400000 FCFA à Lille", TODAY);
    expect(result.filters).toEqual({ city: "Lille", maxBudget: 400000 });
  });

  it("conserve les mots-clés non reconnus", () => {
    const result = parseNaturalSearch("studio lumineux à Paris", TODAY);
    expect(result.filters).toMatchObject({ city: "Paris", type: "studio", q: "lumineux" });
  });

  it("ne confond pas une année avec un budget", () => {
    const result = parseNaturalSearch("studio disponible en janvier 2027", TODAY);
    expect(result.filters.maxBudget).toBeUndefined();
    expect(result.filters.availableBy).toBe("2027-01-31");
  });

  it("gère non meublé sans activer le filtre meublé", () => {
    const result = parseNaturalSearch("non meublé à Nantes", TODAY);
    expect(result.filters.furnished).toBeUndefined();
    expect(result.filters.city).toBe("Nantes");
  });

  it("signale les requêtes sans critère reconnu", () => {
    const result = parseNaturalSearch("avec balcon et vue mer", TODAY);
    expect(result.labels).toEqual(["Mots-clés : balcon vue mer"]);
    expect(result.filters.city).toBeUndefined();
  });
});
