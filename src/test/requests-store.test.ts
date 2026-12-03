import { beforeEach, describe, expect, it, vi } from "vitest";
import type { StoredRequest } from "@/lib/requests-store";

function readStored(): StoredRequest[] {
  return JSON.parse(localStorage.getItem("nido:requests") ?? "[]") as StoredRequest[];
}

beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
});

describe("requests store", () => {
  it("adds a visit request to localStorage", async () => {
    const { addRequest } = await import("@/lib/requests-store");
    addRequest({
      kind: "visite",
      listingId: "marais-studio",
      listingTitle: "Studio Marais",
      data: {
        date: "2026-12-10",
        time: "10:30",
        name: "Marie Dupont",
        email: "marie@exemple.fr",
        phone: "0612345678",
        message: "",
      },
    });

    const stored = readStored();
    expect(stored).toHaveLength(1);
    expect(stored[0]?.id).toEqual(expect.any(String));
    expect(stored[0]?.kind).toBe("visite");
  });

  it("adds an application and keeps a discriminated kind", async () => {
    const { addRequest } = await import("@/lib/requests-store");
    addRequest({
      kind: "dossier",
      listingId: "lyon-t2",
      listingTitle: "T2 Lyon",
      data: validApplication,
    });

    const [request] = readStored();
    expect(request?.kind).toBe("dossier");
    if (request?.kind === "dossier") {
      expect(request.data.firstName).toBe("Marie");
    }
  });

  it("removes a single request", async () => {
    const { addRequest, removeRequest } = await import("@/lib/requests-store");
    addRequest({
      kind: "visite",
      listingId: "a",
      listingTitle: "A",
      data: validVisit,
    });
    const id = readStored()[0]?.id;
    addRequest({ kind: "visite", listingId: "b", listingTitle: "B", data: validVisit });

    if (!id) throw new Error("request id missing");
    removeRequest(id);

    const stored = readStored();
    expect(stored).toHaveLength(1);
    expect(stored.some((request) => request.id === id)).toBe(false);
  });

  it("clears every request", async () => {
    const { addRequest, clearRequests } = await import("@/lib/requests-store");
    addRequest({ kind: "visite", listingId: "a", listingTitle: "A", data: validVisit });
    addRequest({ kind: "visite", listingId: "b", listingTitle: "B", data: validVisit });

    clearRequests();

    expect(readStored()).toHaveLength(0);
  });
});

const validVisit = {
  date: "2026-12-10",
  time: "10:30",
  name: "Marie Dupont",
  email: "marie@exemple.fr",
  phone: "0612345678",
  message: "",
};

const validApplication = {
  firstName: "Marie",
  lastName: "Dupont",
  email: "marie@exemple.fr",
  phone: "0612345678",
  situation: "CDI",
  income: "2400",
  guarantor: "Visale",
  moveIn: "2027-01-05",
};
