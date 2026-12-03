import { cities, typeLabels, type ListingType, type Filters } from "./listings";
import { todayISO } from "./forms";

export interface NaturalSearchResult {
  filters: Filters;
  labels: string[];
}

const MONTHS: Record<string, number> = {
  janvier: 1,
  fevrier: 2,
  mars: 3,
  avril: 4,
  mai: 5,
  juin: 6,
  juillet: 7,
  aout: 8,
  septembre: 9,
  octobre: 10,
  novembre: 11,
  decembre: 12,
};

const MONTHS_PATTERN = Object.keys(MONTHS).join("|");

const STOP_WORDS = new Set([
  "a",
  "au",
  "aux",
  "avec",
  "avant",
  "budget",
  "charge",
  "charges",
  "compris",
  "comprises",
  "dans",
  "de",
  "des",
  "disponible",
  "du",
  "en",
  "et",
  "euro",
  "euros",
  "eur",
  "immediatement",
  "je",
  "jusqu",
  "jusque",
  "la",
  "le",
  "les",
  "loyer",
  "maintenant",
  "max",
  "maximum",
  "meuble",
  "meublee",
  "meubles",
  "meublees",
  "moins",
  "mon",
  "non",
  "ou",
  "par",
  "pas",
  "possible",
  "pour",
  "pres",
  "proche",
  "que",
  "sans",
  "sous",
  "studio",
  "studios",
  "suite",
  "sur",
  "t1",
  "t2",
  "t3",
  "t4",
  "t5",
  "tout",
  "toute",
  "un",
  "une",
  "vers",
  "vide",
]);

const TYPE_WORDS = [
  "studio",
  "studios",
  "appartement",
  "appartements",
  "appart",
  "apparts",
  "colocation",
  "colocations",
  "coloc",
  "colocs",
  "chambre",
  "chambres",
  "t1",
  "t2",
  "t3",
  "t4",
  "t5",
];

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\b(\d)\s(\d{3})\b/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

function lastDayOfMonth(year: number, month: number): string {
  const day = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseBudget(norm: string): number | undefined {
  const patterns = [
    /\b(?:moins de|maximum|max|jusqu a|jusque|sous|budget(?: de)?|loyer(?: de| max)?)\s*(\d{3,4})\b/,
    /\b(\d{3,4})\s*(?:euros?|eur)\b/,
    /\bloyer\s*(?:de|a|max)?\s*(\d{3,4})\b/,
  ];

  for (const pattern of patterns) {
    const match = norm.match(pattern);
    const value = Number(match?.[1]);
    if (Number.isFinite(value) && value > 0) return value;
  }

  const loose = norm.match(/\b(\d{3,4})\b/);
  const value = Number(loose?.[1]);
  const looksLikeYear =
    /\b20\d{2}\b/.test(norm) && !/(euros?|eur|budget|moins|max|sous|loyer)/.test(norm);
  if (!looksLikeYear && Number.isFinite(value) && value >= 300 && value <= 3000) return value;

  return undefined;
}

function parseAvailability(
  norm: string,
  today: string,
): { date: string; label: string } | undefined {
  const iso = norm.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
  if (iso?.[1] && /\b(avant|des|disponible|a partir)\b/.test(norm)) {
    return { date: iso[1], label: `Disponible avant le ${iso[1]}` };
  }

  if (/\b(immediatement|maintenant|tout de suite|des que possible)\b/.test(norm)) {
    return { date: today, label: "Disponible immédiatement" };
  }

  const month = norm.match(
    new RegExp(
      `\\b(?:avant|des|a partir de|pour|en|disponible en|au plus tard en)\\s+(${MONTHS_PATTERN})(?:\\s+(\\d{4}))?\\b`,
    ),
  );
  const monthName = month?.[1];
  if (!monthName) return undefined;

  const monthNumber = MONTHS[monthName];
  if (!monthNumber) return undefined;

  const todayYear = Number(today.slice(0, 4));
  const todayMonth = Number(today.slice(5, 7));
  const explicitYear = Number(month?.[2]);
  const year =
    Number.isFinite(explicitYear) && explicitYear > 0
      ? explicitYear
      : monthNumber >= todayMonth
        ? todayYear
        : todayYear + 1;

  return {
    date: lastDayOfMonth(year, monthNumber),
    label: `Disponible avant fin ${monthName} ${year}`,
  };
}

/** Analyse une requête libre et la convertit en filtres existants, sans appel réseau. */
export function parseNaturalSearch(query: string, today = todayISO()): NaturalSearchResult {
  const norm = normalizeText(query);
  const filters: Filters = {};
  const labels: string[] = [];

  const city = cities.find((candidate) => {
    const normalized = normalizeText(candidate);
    return new RegExp(`\\b${normalized.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(norm);
  });
  if (city) {
    filters.city = city;
    labels.push(`Ville : ${city}`);
  }

  let type: ListingType | undefined;
  if (/\b(colocations?|colocs?|chambres?)\b/.test(norm)) type = "colocation";
  else if (/\bstudios?\b/.test(norm)) type = "studio";
  else if (/\b(appartements?|apparts?)\b|\bt[1-5]\b/.test(norm)) type = "appartement";
  if (type) {
    filters.type = type;
    labels.push(`Type : ${typeLabels[type].toLowerCase()}`);
  }

  const maxBudget = parseBudget(norm);
  if (maxBudget) {
    filters.maxBudget = maxBudget;
    labels.push(`Budget : ≤ ${maxBudget.toLocaleString("fr-FR")} € CC`);
  }

  const furnished = /\bmeuble(?:e|s|es)?\b/.test(norm);
  const notFurnished = /\b(non meuble|non meublee|vide|sans meuble)\b/.test(norm);
  if (furnished && !notFurnished) {
    filters.furnished = true;
    labels.push("Meublé");
  }

  const availability = parseAvailability(norm, today);
  if (availability) {
    filters.availableBy = availability.date;
    labels.push(availability.label);
  }

  const reserved = new Set<string>([
    ...STOP_WORDS,
    ...TYPE_WORDS,
    ...(city ? normalizeText(city).split(/\s+/) : []),
    ...(monthMatchWords(norm) ?? []),
  ]);

  const keywords = norm
    .split(/\s+/)
    .filter((token) => token.length > 2 && !reserved.has(token) && !/^\d+$/.test(token))
    .join(" ");

  if (keywords) {
    filters.q = keywords;
    labels.push(`Mots-clés : ${keywords}`);
  }

  return { filters, labels };
}

function monthMatchWords(norm: string): string[] {
  const match = norm.match(
    new RegExp(
      `\\b(?:avant|des|a partir de|pour|en|disponible en|au plus tard en)\\s+(${MONTHS_PATTERN})(?:\\s+(\\d{4}))?\\b`,
    ),
  );
  return match ? match.slice(1).filter((part): part is string => Boolean(part)) : [];
}
