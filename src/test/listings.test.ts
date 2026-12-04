import { describe, expect, it } from "vitest";
import { fcfaFromEur, filterListings, listings, sortListings, totalRent } from "@/lib/listings";

describe("filterListings", () => {
  it("filters by city", () => {
    const result = filterListings(listings, { city: "Paris" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((listing) => listing.city === "Paris")).toBe(true);
  });

  it("filters by type", () => {
    const result = filterListings(listings, { type: "colocation" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((listing) => listing.type === "colocation")).toBe(true);
  });

  it("filters by total budget including charges", () => {
    const budget = fcfaFromEur(700);
    const result = filterListings(listings, { maxBudget: budget });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((listing) => totalRent(listing) <= budget)).toBe(true);
  });

  it("filters by availability date", () => {
    const result = filterListings(listings, { availableBy: "2027-01-01" });
    expect(result.every((listing) => listing.availableFrom <= "2027-01-01")).toBe(true);
  });

  it("filters furnished listings only", () => {
    const result = filterListings(listings, { furnished: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((listing) => listing.furnished)).toBe(true);
  });

  it("searches in title, city and district", () => {
    expect(filterListings(listings, { q: "marais" })).toHaveLength(1);
    expect(filterListings(listings, { q: "Lyon" })).toHaveLength(1);
    expect(filterListings(listings, { q: "introuvable" })).toHaveLength(0);
  });
});

describe("sortListings", () => {
  it("sorts by price ascending", () => {
    const result = sortListings(listings, "price-asc");
    const prices = result.map(totalRent);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("sorts by price descending", () => {
    const result = sortListings(listings, "price-desc");
    const prices = result.map(totalRent);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  it("sorts by surface descending", () => {
    const result = sortListings(listings, "surface-desc");
    const surfaces = result.map((listing) => listing.surface);
    expect(surfaces).toEqual([...surfaces].sort((a, b) => b - a));
  });

  it("keeps the original order by default", () => {
    expect(sortListings(listings, "recommande").map((listing) => listing.id)).toEqual(
      listings.map((listing) => listing.id),
    );
  });
});
