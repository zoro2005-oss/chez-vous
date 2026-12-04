import { useState } from "react";
import { Calculator, Info, Wallet } from "lucide-react";
import {
  DEFAULT_COST_OPTIONS,
  DEFAULT_NET_INCOME,
  estimateMonthlyCost,
} from "@/lib/cost-simulator";
import { formatFcfa, type Listing } from "@/lib/listings";
import { cn } from "@/lib/utils";

const inputCls = "field h-10 w-full text-sm";

export function CostSimulator({ listing }: { listing: Listing }) {
  const [income, setIncome] = useState(String(DEFAULT_NET_INCOME));
  const netIncome = Number(income);
  const simulation = estimateMonthlyCost(listing, Number.isFinite(netIncome) ? netIncome : 0);
  const ratio = simulation.housingRatio;
  const isTight = ratio !== null && ratio > 0.33;

  const lines = [
    ["Loyer hors charges", simulation.rent],
    ["Charges", simulation.charges],
    ["Électricité estimée", simulation.electricity],
    ["Eau estimée", simulation.water],
    ["Internet estimé", simulation.internet],
    ["Assurance habitation", simulation.insurance],
  ] as const;

  return (
    <div className="glass-strong rounded-[2rem] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Calculator className="size-3.5" /> Simulateur
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold">Coût réel mensuel</h2>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-primary/15 text-primary">
          <Wallet className="size-5" />
        </span>
      </div>

      <label className="mt-4 block">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Revenu net mensuel (FCFA)
        </span>
        <input
          type="number"
          min={0}
          step={10000}
          inputMode="numeric"
          value={income}
          onChange={(event) => setIncome(event.target.value)}
          className={inputCls + " mt-1"}
          aria-label="Revenu net mensuel en FCFA"
        />
      </label>

      <dl className="mt-4 space-y-1.5 text-sm">
        {lines.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium">{formatFcfa(value)}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t border-border/60 pt-2 text-base font-semibold">
          <dt>Total estimé</dt>
          <dd>{formatFcfa(simulation.total)}</dd>
        </div>
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="glass-subtle rounded-2xl p-3">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Salaire recommandé
          </p>
          <p className="font-display text-lg font-semibold">
            {formatFcfa(simulation.recommendedSalary)}
          </p>
          <p className="text-[10px] text-muted-foreground">règle des 33 %</p>
        </div>
        <div
          className={cn(
            "glass-subtle rounded-2xl p-3",
            simulation.remaining < 0 && "bg-destructive/10 text-destructive",
          )}
        >
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Reste à vivre
          </p>
          <p className="font-display text-lg font-semibold">{formatFcfa(simulation.remaining)}</p>
          <p className="text-[10px] text-muted-foreground">
            {ratio === null ? "revenu non renseigné" : `${Math.round(ratio * 100)} % du revenu`}
          </p>
        </div>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-foreground/10">
        <div
          className={cn("h-full rounded-full", isTight ? "bg-destructive" : "bg-primary")}
          style={{ width: `${Math.min(100, Math.round((ratio ?? 0) * 100))}%` }}
        />
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-3 shrink-0" />
        Estimations locales : électricité {formatFcfa(DEFAULT_COST_OPTIONS.electricityPerM2)}/m²,
        eau {formatFcfa(DEFAULT_COST_OPTIONS.waterPerPerson)}, internet{" "}
        {formatFcfa(DEFAULT_COST_OPTIONS.internet)} et assurance{" "}
        {formatFcfa(DEFAULT_COST_OPTIONS.insurance)}. Les montants réels peuvent varier.
      </p>
    </div>
  );
}
