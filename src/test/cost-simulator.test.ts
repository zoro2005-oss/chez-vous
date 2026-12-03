import { describe, expect, it } from "vitest";
import { estimateMonthlyCost, DEFAULT_COST_OPTIONS } from "@/lib/cost-simulator";
import { getListing } from "@/lib/listings";

const studio = getListing("studio-marais-paris");

if (!studio) throw new Error("annonce de test introuvable");

describe("simulateur de coût mensuel", () => {
  it("additionne loyer, charges et estimations", () => {
    const result = estimateMonthlyCost(studio, 2500);
    expect(result).toMatchObject({
      rent: 890,
      charges: 70,
      electricity: 19,
      water: 18,
      internet: 30,
      insurance: 12,
      total: 1039,
      netIncome: 2500,
      remaining: 1461,
    });
  });

  it("recommande un salaire selon la règle des 33 %", () => {
    const result = estimateMonthlyCost(studio, 2500);
    expect(result.recommendedSalary).toBe(3149);
    expect(result.recommendedSalary * 0.33).toBeGreaterThanOrEqual(result.total);
  });

  it("calcule le ratio logement", () => {
    const result = estimateMonthlyCost(studio, 2500);
    expect(result.housingRatio).toBeCloseTo(1039 / 2500, 5);
  });

  it("gère un revenu nul", () => {
    const result = estimateMonthlyCost(studio, 0);
    expect(result.housingRatio).toBeNull();
    expect(result.remaining).toBe(-result.total);
  });

  it("adapte les estimations au nombre d'occupants", () => {
    const result = estimateMonthlyCost(studio, 2500, {
      ...DEFAULT_COST_OPTIONS,
      occupants: 2,
    });
    expect(result.water).toBe(36);
  });

  it("adapte l'électricité à la surface", () => {
    const small = estimateMonthlyCost({ rent: 500, charges: 50, surface: 10 });
    const large = estimateMonthlyCost({ rent: 500, charges: 50, surface: 100 });
    expect(large.electricity).toBeGreaterThan(small.electricity);
  });
});
