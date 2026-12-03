import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CalendarCheck, CalendarDays, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, inputCls } from "@/components/Field";
import { visitSchema, toErrors, type FieldErrors } from "@/lib/forms";
import { addRequest, useRequests } from "@/lib/requests-store";
import type { Listing } from "@/lib/listings";
import { VISIT_TIMES, isSlotBooked, nextVisitDates } from "@/lib/visit-slots";
import { cn } from "@/lib/utils";

const initial = { date: "", time: "", name: "", email: "", phone: "", message: "" };

const shortWeekday = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "short" });
const shortDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

export function VisitForm({ listing, onDone }: { listing: Listing; onDone?: () => void }) {
  const requests = useRequests();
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

  const setSlot = (date: string, time: string) => {
    const next = { ...values, date, time };
    setValues(next);
    if (touched) {
      const r = visitSchema.safeParse(next);
      setErrors(r.success ? {} : toErrors(r.error));
    }
  };

  const chooseDate = (date: string) =>
    setSlot(
      date,
      values.time && !isSlotBooked(requests, listing.id, date, values.time) ? values.time : "",
    );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const r = visitSchema.safeParse(values);
    if (!r.success) {
      setErrors(toErrors(r.error));
      toast.error("Merci de corriger les champs indiqués");
      return;
    }
    if (isSlotBooked(requests, listing.id, r.data.date, r.data.time)) {
      toast.error("Ce créneau n'est plus disponible", {
        description: "Choisissez un autre horaire dans la liste.",
      });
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

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="rounded-2xl border border-border/60 bg-foreground/[0.02] p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
            <CalendarDays className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">Créneaux proposés</p>
            <p className="text-xs text-muted-foreground">
              Choisissez un jour puis un horaire. Les créneaux déjà réservés sont bloqués.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {nextVisitDates().map((date) => {
            const selected = values.date === date;
            return (
              <button
                key={date}
                type="button"
                aria-pressed={selected}
                onClick={() => chooseDate(date)}
                className={cn(
                  "field flex h-auto flex-col items-start gap-0.5 px-3 py-2 text-left transition-all",
                  selected
                    ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
                    : "hover:bg-foreground/5",
                )}
              >
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {shortWeekday(date)}
                </span>
                <span className="text-sm font-semibold capitalize">{shortDate(date)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {VISIT_TIMES.map((time) => {
            const booked = values.date
              ? isSlotBooked(requests, listing.id, values.date, time)
              : false;
            const selected = values.time === time;
            return (
              <button
                key={time}
                type="button"
                disabled={!values.date || booked}
                aria-pressed={selected}
                onClick={() => setSlot(values.date, time)}
                className={cn(
                  "field flex items-center justify-center gap-1.5 px-3 text-sm font-semibold transition-all",
                  !values.date
                    ? "cursor-not-allowed opacity-40"
                    : booked
                      ? "cursor-not-allowed border-border/50 bg-foreground/5 text-muted-foreground opacity-60"
                      : selected
                        ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25"
                        : "hover:bg-foreground/5",
                )}
              >
                <Clock className="size-3.5" />
                {booked ? "Complet" : time}
              </button>
            );
          })}
        </div>

        {touched && (errors["date"] || errors["time"]) && (
          <p className="mt-3 text-xs font-medium text-destructive">
            {errors["date"] ?? errors["time"]}
          </p>
        )}
      </div>

      <Field id="v-name" label="Nom complet" error={errors["name"]}>
        <input
          id="v-name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Marie Dupont"
          className={inputCls(errors["name"])}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="v-email" label="E-mail" error={errors["email"]}>
          <input
            id="v-email"
            type="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="marie@exemple.fr"
            className={inputCls(errors["email"])}
          />
        </Field>
        <Field id="v-phone" label="Téléphone" error={errors["phone"]}>
          <input
            id="v-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="06 12 34 56 78"
            className={inputCls(errors["phone"])}
          />
        </Field>
      </div>
      <Field id="v-message" label="Message (facultatif)" error={errors["message"]}>
        <textarea
          id="v-message"
          rows={3}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Présentez-vous en quelques mots…"
          className={inputCls(errors["message"]) + " h-auto py-2"}
        />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        <CalendarCheck /> Envoyer la demande de visite
      </Button>
    </form>
  );
}
