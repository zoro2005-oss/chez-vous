import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, inputCls } from "@/components/Field";
import { visitSchema, toErrors, type FieldErrors } from "@/lib/forms";
import { addRequest } from "@/lib/requests-store";
import type { Listing } from "@/lib/listings";

const slots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];
const initial = { date: "", time: "", name: "", email: "", phone: "", message: "" };

export function VisitForm({ listing, onDone }: { listing: Listing; onDone?: () => void }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState(false);

  const set = (k: keyof typeof initial, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched) {
      const r = visitSchema.safeParse(next);
      setErrors(r.success ? {} : toErrors(r.error));
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const r = visitSchema.safeParse(values);
    if (!r.success) {
      setErrors(toErrors(r.error));
      toast.error("Merci de corriger les champs indiqués");
      return;
    }
    addRequest({
      kind: "visite",
      listingId: listing.id,
      listingTitle: listing.title,
      data: { ...r.data },
    });
    toast.success("Demande de visite envoyée", {
      description: `Le ${new Date(r.data.date).toLocaleDateString("fr-FR")} à ${r.data.time} — retrouvez-la dans « Mes demandes ».`,
    });
    setValues(initial);
    setErrors({});
    setTouched(false);
    onDone?.();
  };

  const minDate = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="v-date" label="Date souhaitée" error={errors["date"]}>
          <input id="v-date" type="date" min={minDate} value={values.date} onChange={(e) => set("date", e.target.value)} className={inputCls(errors["date"])} />
        </Field>
        <Field id="v-time" label="Créneau" error={errors["time"]}>
          <select id="v-time" value={values.time} onChange={(e) => set("time", e.target.value)} className={inputCls(errors["time"])}>
            <option value="">Choisir…</option>
            {slots.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="v-name" label="Nom complet" error={errors["name"]}>
        <input id="v-name" value={values.name} onChange={(e) => set("name", e.target.value)} placeholder="Marie Dupont" className={inputCls(errors["name"])} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="v-email" label="E-mail" error={errors["email"]}>
          <input id="v-email" type="email" value={values.email} onChange={(e) => set("email", e.target.value)} placeholder="marie@exemple.fr" className={inputCls(errors["email"])} />
        </Field>
        <Field id="v-phone" label="Téléphone" error={errors["phone"]}>
          <input id="v-phone" type="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} placeholder="06 12 34 56 78" className={inputCls(errors["phone"])} />
        </Field>
      </div>
      <Field id="v-message" label="Message (facultatif)" error={errors["message"]}>
        <textarea id="v-message" rows={3} value={values.message} onChange={(e) => set("message", e.target.value)} placeholder="Présentez-vous en quelques mots…" className={inputCls(errors["message"]) + " h-auto py-2"} />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        <CalendarCheck /> Envoyer la demande de visite
      </Button>
    </form>
  );
}
