import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, inputCls } from "@/components/Field";
import { applicationSchema, toErrors, todayISO, type FieldErrors } from "@/lib/forms";
import { addRequest } from "@/lib/requests-store";
import type { Listing } from "@/lib/listings";

const initial = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  situation: "",
  income: "",
  guarantor: "",
  moveIn: "",
  consent: "",
};
type Key = keyof typeof initial;

export function ApplicationForm({ listing, onDone }: { listing: Listing; onDone?: () => void }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState(false);

  const set = (k: Key, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched) {
      const r = applicationSchema.safeParse(next);
      setErrors(r.success ? {} : toErrors(r.error));
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const r = applicationSchema.safeParse(values);
    if (!r.success) {
      setErrors(toErrors(r.error));
      toast.error("Votre dossier est incomplet", { description: "Vérifiez les champs en rouge." });
      return;
    }
    const { consent: _c, ...data } = r.data;
    addRequest({ kind: "dossier", listingId: listing.id, listingTitle: listing.title, data });
    toast.success("Dossier déposé avec succès", {
      description: "Le propriétaire reviendra vers vous sous 48 h. Suivi dans « Mes demandes ».",
    });
    setValues(initial);
    setErrors({});
    setTouched(false);
    onDone?.();
  };

  const minDate = todayISO();
  const text = (k: Key, label: string, props: Record<string, string> = {}) => (
    <Field id={`a-${k}`} label={label} error={errors[k]}>
      <input
        id={`a-${k}`}
        value={values[k]}
        onChange={(e) => set(k, e.target.value)}
        className={inputCls(errors[k])}
        {...props}
      />
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <fieldset className="space-y-4">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
          Informations personnelles
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {text("firstName", "Prénom", { placeholder: "Marie" })}
          {text("lastName", "Nom", { placeholder: "Dupont" })}
          {text("email", "E-mail", { type: "email", placeholder: "marie@exemple.fr" })}
          {text("phone", "Téléphone", { type: "tel", placeholder: "06 12 34 56 78" })}
        </div>
      </fieldset>
      <fieldset className="space-y-4">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
          Situation
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="a-situation" label="Situation professionnelle" error={errors["situation"]}>
            <select
              id="a-situation"
              value={values.situation}
              onChange={(e) => set("situation", e.target.value)}
              className={inputCls(errors["situation"])}
            >
              <option value="">Choisir…</option>
              <option>CDI</option>
              <option>CDD</option>
              <option>Étudiant·e</option>
              <option>Alternant·e</option>
              <option>Indépendant·e</option>
              <option>Retraité·e</option>
            </select>
          </Field>
          {text("income", "Revenus nets mensuels (FCFA)", {
            inputMode: "numeric",
            placeholder: "1600000",
          })}
        </div>
      </fieldset>
      <fieldset className="space-y-4">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
          Garantie & emménagement
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="a-guarantor" label="Garant" error={errors["guarantor"]}>
            <select
              id="a-guarantor"
              value={values.guarantor}
              onChange={(e) => set("guarantor", e.target.value)}
              className={inputCls(errors["guarantor"])}
            >
              <option value="">Choisir…</option>
              <option>Garant physique (famille)</option>
              <option>Garantie Visale</option>
              <option>Garantie bancaire</option>
              <option>Organisme privé (GarantMe…)</option>
              <option>Sans garant</option>
            </select>
          </Field>
          <Field id="a-moveIn" label="Date d'emménagement" error={errors["moveIn"]}>
            <input
              id="a-moveIn"
              type="date"
              min={minDate}
              value={values.moveIn}
              onChange={(e) => set("moveIn", e.target.value)}
              className={inputCls(errors["moveIn"])}
            />
          </Field>
        </div>
      </fieldset>
      <div className={errors["consent"] ? "animate-shake" : ""}>
        <label className="glass-subtle flex items-start gap-3 rounded-2xl p-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={values.consent === "oui"}
            onChange={(e) => set("consent", e.target.checked ? "oui" : "")}
            className="mt-0.5 size-4 accent-primary"
          />
          J'accepte que mes informations soient transmises au propriétaire pour l'étude de mon
          dossier.
        </label>
        {errors["consent"] && (
          <p
            role="alert"
            className="mt-1 text-xs font-medium text-destructive animate-in fade-in slide-in-from-top-1"
          >
            {errors["consent"]}
          </p>
        )}
      </div>
      <Button type="submit" size="lg" className="w-full">
        <FileCheck2 /> Déposer mon dossier
      </Button>
    </form>
  );
}
