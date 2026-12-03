import { describe, expect, it } from "vitest";
import type { StoredRequest } from "@/lib/requests-store";
import {
  addDaysISO,
  availableVisitSlots,
  buildVisitSlots,
  isSlotBooked,
  nextVisitDates,
  slotKey,
  VISIT_TIMES,
} from "@/lib/visit-slots";

function visitRequest(
  date: string,
  time: string,
  kind: "visite" | "dossier" = "visite",
): StoredRequest {
  if (kind === "dossier") {
    return {
      id: "dossier-1",
      createdAt: "2026-01-01T10:00:00.000Z",
      kind: "dossier",
      listingId: "listing-1",
      listingTitle: "Annonce test",
      data: {
        firstName: "Marie",
        lastName: "Dupont",
        email: "marie@exemple.fr",
        phone: "0612345678",
        situation: "CDI",
        income: "2400",
        guarantor: "Visale",
        moveIn: "2027-01-01",
      },
    };
  }
  return {
    id: "visite-1",
    createdAt: "2026-01-01T10:00:00.000Z",
    kind: "visite",
    listingId: "listing-1",
    listingTitle: "Annonce test",
    data: {
      date,
      time,
      name: "Marie Dupont",
      email: "marie@exemple.fr",
      phone: "0612345678",
      message: "",
    },
  };
}

describe("visit slots", () => {
  it("ajoute des jours à une date ISO", () => {
    expect(addDaysISO("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("génère des jours ouvrés sans dimanche", () => {
    const dates = nextVisitDates("2026-12-06", 4);
    expect(dates).toEqual(["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10"]);
    expect(dates.every((date) => new Date(`${date}T12:00:00`).getDay() !== 0)).toBe(true);
  });

  it("construit tous les créneaux et des clés uniques", () => {
    const slots = buildVisitSlots("2026-12-07", 2);
    expect(slots).toHaveLength(2 * VISIT_TIMES.length);
    expect(new Set(slots.map((slot) => slot.key)).size).toBe(slots.length);
    expect(slotKey("listing-1", "2026-12-07", "10:00")).toBe("listing-1|2026-12-07|10:00");
  });

  it("détecte un créneau déjà réservé", () => {
    const requests = [visitRequest("2026-12-07", "10:00")];
    expect(isSlotBooked(requests, "listing-1", "2026-12-07", "10:00")).toBe(true);
    expect(isSlotBooked(requests, "listing-1", "2026-12-07", "12:00")).toBe(false);
    expect(isSlotBooked(requests, "listing-2", "2026-12-07", "10:00")).toBe(false);
  });

  it("ne bloque pas un créneau à cause d'un dossier", () => {
    const requests = [visitRequest("2026-12-07", "10:00", "dossier")];
    expect(isSlotBooked(requests, "listing-1", "2026-12-07", "10:00")).toBe(false);
  });

  it("exclut les créneaux réservés de la liste disponible", () => {
    const requests = [visitRequest("2026-12-07", "10:00")];
    const available = availableVisitSlots(requests, "listing-1", "2026-12-07", 1);
    expect(available).toHaveLength(VISIT_TIMES.length - 1);
    expect(available.some((slot) => slot.time === "10:00")).toBe(false);
  });
});
