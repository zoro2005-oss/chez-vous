import { todayISO } from "./forms";
import type { StoredRequest } from "./requests-store";

export const VISIT_TIMES = ["10:00", "12:00", "15:00", "17:30"] as const;
export const VISIT_DAYS = 4;

export interface VisitSlot {
  date: string;
  time: string;
  key: string;
}

function isoFromDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysISO(iso: string, days: number): string {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return isoFromDate(date);
}

/** Génère les prochains jours de visite, dimanche exclu. */
export function nextVisitDates(fromISO = todayISO(), count = VISIT_DAYS): string[] {
  const dates: string[] = [];
  let current = fromISO;

  while (dates.length < count) {
    const day = new Date(`${current}T12:00:00`).getDay();
    if (day !== 0) dates.push(current);
    current = addDaysISO(current, 1);
  }

  return dates;
}

export function slotKey(listingId: string, date: string, time: string): string {
  return `${listingId}|${date}|${time}`;
}

export function isSlotBooked(
  requests: StoredRequest[],
  listingId: string,
  date: string,
  time: string,
): boolean {
  return requests.some(
    (request) =>
      request.kind === "visite" &&
      request.listingId === listingId &&
      request.data.date === date &&
      request.data.time === time,
  );
}

export function buildVisitSlots(fromISO = todayISO(), days = VISIT_DAYS): VisitSlot[] {
  const dates = nextVisitDates(fromISO, days);
  return dates.flatMap((date) =>
    VISIT_TIMES.map((time) => ({ date, time, key: `${date}|${time}` })),
  );
}

export function availableVisitSlots(
  requests: StoredRequest[],
  listingId: string,
  fromISO = todayISO(),
  days = VISIT_DAYS,
): VisitSlot[] {
  return buildVisitSlots(fromISO, days).filter(
    (slot) => !isSlotBooked(requests, listingId, slot.date, slot.time),
  );
}
