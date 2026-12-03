import type { Listing } from "./listings";

export interface CostEstimateOptions {
  electricityPerM2: number;
  waterPerPerson: number;
  internet: number;
  insurance: number;
  occupants: number;
}

export const DEFAULT_COST_OPTIONS: CostEstimateOptions = {
  electricityPerM2: 0.8,
  waterPerPerson: 18,
  internet: 30,
  insurance: 12,
  occupants: 1,
};

export interface MonthlyCostSimulation {
  rent: number;
  charges: number;
  electricity: number;
  water: number;
  internet: number;
  insurance: number;
  total: number;
  recommendedSalary: number;
  netIncome: number;
  remaining: number;
  housingRatio: number | null;
}

/** Estime le coût mensuel réel et le salaire recommandé (règle des 33 %). */
export function estimateMonthlyCost(
  listing: Pick<Listing, "rent" | "charges" | "surface">,
  netIncome = 2500,
  options: CostEstimateOptions = DEFAULT_COST_OPTIONS,
): MonthlyCostSimulation {
  const electricity = Math.max(15, Math.round(listing.surface * options.electricityPerM2));
  const water = Math.round(options.waterPerPerson * Math.max(1, options.occupants));
  const total =
    listing.rent + listing.charges + electricity + water + options.internet + options.insurance;
  const income = Math.max(0, Math.round(netIncome));

  return {
    rent: listing.rent,
    charges: listing.charges,
    electricity,
    water,
    internet: options.internet,
    insurance: options.insurance,
    total,
    recommendedSalary: Math.ceil((total * 100) / 33),
    netIncome: income,
    remaining: income - total,
    housingRatio: income > 0 ? total / income : null,
  };
}
