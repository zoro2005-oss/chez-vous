import { z } from "zod";

const phone = z
  .string()
  .trim()
  .regex(/^(\+33\s?|0)[1-9](\s?\d{2}){4}$/, { message: "Numéro invalide (ex. 06 12 34 56 78)" });

export const todayISO = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const visitSchema = z.object({
  date: z
    .string()
    .min(1, { message: "Choisissez une date" })
    .refine((d) => d >= todayISO(), { message: "La date doit être aujourd'hui ou plus tard" }),
  time: z.string().min(1, { message: "Choisissez un créneau" }),
  name: z.string().trim().min(2, { message: "Indiquez votre nom complet" }).max(100),
  email: z.string().trim().email({ message: "Adresse e-mail invalide" }).max(255),
  phone,
  message: z.string().trim().max(1000, { message: "1000 caractères maximum" }),
});

export const applicationSchema = z.object({
  firstName: z.string().trim().min(2, { message: "Prénom requis" }).max(60),
  lastName: z.string().trim().min(2, { message: "Nom requis" }).max(60),
  email: z.string().trim().email({ message: "Adresse e-mail invalide" }).max(255),
  phone,
  situation: z.string().min(1, { message: "Sélectionnez votre situation" }),
  income: z
    .string()
    .trim()
    .regex(/^\d+$/, { message: "Montant en FCFA, chiffres uniquement" })
    .refine((v) => Number(v) > 0 && Number(v) < 100000000, { message: "Montant invalide" }),
  guarantor: z.string().min(1, { message: "Précisez votre garant" }),
  moveIn: z
    .string()
    .min(1, { message: "Choisissez une date d'emménagement" })
    .refine((d) => d >= todayISO(), { message: "La date doit être dans le futur" }),
  consent: z.literal("oui", { message: "Vous devez accepter le traitement de vos données" }),
});

export type FieldErrors = Record<string, string>;

export function toErrors(err: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? "");
    if (!out[k]) out[k] = issue.message;
  }
  return out;
}
