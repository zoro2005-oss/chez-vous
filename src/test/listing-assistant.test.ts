import { describe, expect, it } from "vitest";
import { answerListingQuestion } from "@/lib/listing-assistant";
import { formatFcfa, getListing, totalRent } from "@/lib/listings";

const studio = getListing("studio-marais-paris");
const coloc = getListing("coloc-chartrons-bordeaux");

if (!studio || !coloc) throw new Error("annonces de test introuvables");

describe("assistant local", () => {
  it("répond sur le loyer et les charges", () => {
    const result = answerListingQuestion("Quel est le loyer ?", studio);
    expect(result.intent).toBe("loyer");
    expect(result.answer).toContain(formatFcfa(totalRent(studio)));
  });

  it("répond sur la disponibilité", () => {
    const result = answerListingQuestion("Quand est-il disponible ?", studio);
    expect(result.intent).toBe("disponibilite");
    expect(result.answer).toContain("5 janvier 2027");
  });

  it("répond sur les transports", () => {
    const result = answerListingQuestion("Quels transports à proximité ?", studio);
    expect(result.intent).toBe("transport");
    expect(result.answer).toContain("Filles du Calvaire");
  });

  it("répond sur l'ameublement", () => {
    const result = answerListingQuestion("Est-ce meublé ?", studio);
    expect(result.intent).toBe("meuble");
    expect(result.answer).toMatch(/meublé/i);
  });

  it("répond sur la caution", () => {
    const result = answerListingQuestion("Quelle caution faut-il ?", studio);
    expect(result.intent).toBe("caution");
    expect(result.answer).toContain(formatFcfa(studio.deposit));
  });

  it("présente les colocataires d'une colocation", () => {
    const result = answerListingQuestion("Qui sont les colocs ?", coloc);
    expect(result.intent).toBe("colocation");
    expect(result.answer).toContain("Camille");
  });

  it("indique quand ce n'est pas une colocation", () => {
    const result = answerListingQuestion("Qui sont les colocs ?", studio);
    expect(result.intent).toBe("colocation");
    expect(result.answer).toContain("n'est pas une colocation");
  });

  it("reste prudent sur les animaux", () => {
    const result = answerListingQuestion("Puis-je venir avec mon chat ?", studio);
    expect(result.intent).toBe("animaux");
    expect(result.answer).toContain("ne précise pas");
  });

  it("donne un résumé par défaut", () => {
    const result = answerListingQuestion("Bonjour", studio);
    expect(result.intent).toBe("general");
    expect(result.answer).toContain(studio.title);
  });
});
