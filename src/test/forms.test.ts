import { describe, expect, it } from "vitest";
import { applicationSchema, todayISO, toErrors, visitSchema } from "@/lib/forms";

const validVisit = {
  date: todayISO(),
  time: "10:30",
  name: "Marie Dupont",
  email: "marie@exemple.fr",
  phone: "06 12 34 56 78",
  message: "",
};

const validApplication = {
  firstName: "Marie",
  lastName: "Dupont",
  email: "marie@exemple.fr",
  phone: "06 12 34 56 78",
  situation: "CDI",
  income: "2400",
  guarantor: "Garantie Visale",
  moveIn: todayISO(),
  consent: "oui",
};

describe("visitSchema", () => {
  it("accepts a complete visit request", () => {
    expect(visitSchema.safeParse(validVisit).success).toBe(true);
  });

  it("rejects a past date", () => {
    const result = visitSchema.safeParse({ ...validVisit, date: "2000-01-01" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid phone number", () => {
    const result = visitSchema.safeParse({ ...validVisit, phone: "123" });
    expect(result.success).toBe(false);
  });

  it("returns readable field errors", () => {
    const result = visitSchema.safeParse({ ...validVisit, email: "nope" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(toErrors(result.error)["email"]).toBe("Adresse e-mail invalide");
    }
  });
});

describe("applicationSchema", () => {
  it("accepts a complete application", () => {
    expect(applicationSchema.safeParse(validApplication).success).toBe(true);
  });

  it("requires consent", () => {
    const result = applicationSchema.safeParse({ ...validApplication, consent: "" });
    expect(result.success).toBe(false);
  });

  it("rejects a non-numeric income", () => {
    const result = applicationSchema.safeParse({ ...validApplication, income: "beaucoup" });
    expect(result.success).toBe(false);
  });

  it("rejects a past move-in date", () => {
    const result = applicationSchema.safeParse({ ...validApplication, moveIn: "2000-01-01" });
    expect(result.success).toBe(false);
  });
});
