import { describe, expect, it } from "vitest";
import {
  DEFAULT_COST_OPTIONS,
  DEFAULT_NET_INCOME,
  estimateMonthlyCost,
} from "@/lib/cost-simulator";
import { fcfaFromEur, getListing } from "@/lib/listings";

const studio = getListing("studio-marais-paris");

if (!studio) throw new Error("annonce de test introuvable");

const rent = fcfaFromEur(890);
const charges = fcfaFromEur(70);
const electricity = Math.max(
  fcfaFromEur(15),
  Math.round(studio.surface * DEFAULT_COST_OPTIONS.electricityPerM2),
);
const water = fcfaFromEur(18);
const internet = fcfaFromEur(30);
const insurance = fcfaFromEur(12);
const total = rent + charges + electricity + water + internet + insurance;

describe("simulateur de coût mensuel", () => {
  it("additionne loyer, charges et estimations", () => {
    const result = estimateMonthlyCost(studio, DEFAULT_NET_INCOME);
    expect(result).toMatchObject({
      rent,
      charges,
      electricity,
      water,
      internet,
      insurance,
      total,
      netIncome: DEFAULT_NET_INCOME,
      remaining: DEFAULT_NET_INCOME - total,
    });
  });

  it("recommande un salaire selon la règle des 33 %", () => {
    const result = estimateMonthlyCost(studio, DEFAULT_NET_INCOME);
    expect(result.recommendedSalary).toBe(Math.ceil((total * 100) / 33));
    expect(result.recommendedSalary * 0.33).toBeGreaterThanOrEqual(result.total);
  });

  it("calcule le ratio logement", () => {
    const result = estimateMonthlyCost(studio, DEFAULT_NET_INCOME);
    expect(result.housingRatio).toBeCloseTo(total / DEFAULT_NET_INCOME, 5);
  });

  it("gère un revenu nul", () => {
    const result = estimateMonthlyCost(studio, 0);
    expect(result.housingRatio).toBeNull();
    expect(result.remaining).toBe(-result.total);
  });

  it("adapte les estimations au nombre d'occupants", () => {
    const result = estimateMonthlyCost(studio, DEFAULT_NET_INCOME, {
      ...DEFAULT_COST_OPTIONS,
      occupants: 2,
    });
    expect(result.water).toBe(fcfaFromEur(18) * 2);
  });

  it("adapte l'électricité à la surface", () => {
    const small = estimateMonthlyCost({ rent: 500, charges: 50, surface: 10 });
    const large = estimateMonthlyCost({ rent: 500, charges: 50, surface: 100 });
    expect(large.electricity).toBeGreaterThan(small.electricity);
  });
});
