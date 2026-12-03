import { Link } from "@tanstack/react-router";
import { CalendarClock, CalendarDays, FileText, Inbox, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearRequests, removeRequest, useRequests } from "@/lib/requests-store";
import { toast } from "sonner";

export function RequestsList() {
  const requests = useRequests();

  return (
    <div className="space-y-3">
      {requests.length === 0 && (
        <div className="grid place-items-center gap-2 py-16 text-center text-muted-foreground">
          <span className="grid size-16 place-items-center rounded-full bg-foreground/5">
            <Inbox className="size-8" />
          </span>
          <p className="font-medium text-foreground">Aucune demande pour l'instant.</p>
          <p className="max-w-[16rem] text-xs">
            Demandez une visite ou déposez un dossier depuis une annonce.
          </p>
        </div>
      )}

      {requests.map((request) => (
        <article
          key={request.id}
          className="glass-subtle rounded-2xl p-4 animate-in fade-in slide-in-from-right-4"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <div className="min-w-0">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  request.kind === "visite"
                    ? "bg-primary/15 text-primary"
                    : "bg-secondary/60 text-secondary-foreground"
                }`}
              >
                {request.kind === "visite" ? (
                  <CalendarClock className="size-3" />
                ) : (
                  <FileText className="size-3" />
                )}
                {request.kind === "visite" ? "Demande de visite" : "Dossier de location"}
              </span>
              <Link
                to="/annonces/$id"
                params={{ id: request.listingId }}
                className="mt-2 block truncate font-semibold transition-colors hover:text-primary"
              >
                {request.listingTitle}
              </Link>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Supprimer cette demande"
              onClick={() => removeRequest(request.id)}
              className="size-9 text-muted-foreground hover:text-destructive"
            >
              <Trash2 />
            </Button>
          </div>

          <dl className="mt-2 space-y-0.5 text-sm text-muted-foreground">
            {request.kind === "visite" ? (
              <>
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="size-3.5 text-primary" />
                  {new Date(request.data.date).toLocaleDateString("fr-FR")} à {request.data.time}
                </div>
                <div className="truncate">
                  {request.data.name} · {request.data.email}
                </div>
              </>
            ) : (
              <>
                <div className="truncate">
                  {request.data.firstName} {request.data.lastName} · {request.data.situation}
                </div>
                <div>Garant : {request.data.guarantor}</div>
                <div>
                  Emménagement : {new Date(request.data.moveIn).toLocaleDateString("fr-FR")}
                </div>
              </>
            )}
          </dl>

          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Envoyée le{" "}
              {new Date(request.createdAt).toLocaleString("fr-FR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </span>
            <span className="rounded-full bg-foreground/5 px-2 py-0.5 font-medium">En attente</span>
          </div>
        </article>
      ))}

      {requests.length > 0 && (
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            clearRequests();
            toast("Historique effacé");
          }}
        >
          Tout effacer
        </Button>
      )}
    </div>
  );
}
