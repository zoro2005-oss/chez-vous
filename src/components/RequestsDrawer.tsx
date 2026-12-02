import { Link } from "@tanstack/react-router";
import { CalendarClock, FileText, Inbox, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { clearRequests, removeRequest, useRequests } from "@/lib/requests-store";
import { toast } from "sonner";

export function RequestsDrawer() {
  const requests = useRequests();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative rounded-full">
          <Inbox /> Mes demandes
          {requests.length > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground animate-in zoom-in">
              {requests.length}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col gap-0 sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="font-display text-2xl">Mes demandes</SheetTitle>
          <SheetDescription>Visites et dossiers enregistrés sur cet appareil.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {requests.length === 0 && (
            <div className="grid place-items-center gap-2 py-16 text-center text-muted-foreground">
              <Inbox className="size-10" />
              <p>Aucune demande pour l'instant.</p>
              <p className="text-xs">Demandez une visite ou déposez un dossier depuis une annonce.</p>
            </div>
          )}
          {requests.map((r) => (
            <article key={r.id} className="rounded-xl border bg-card p-4 shadow-xs animate-in fade-in slide-in-from-right-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <div className="min-w-0">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${r.kind === "visite" ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}>
                    {r.kind === "visite" ? <CalendarClock className="size-3" /> : <FileText className="size-3" />}
                    {r.kind === "visite" ? "Demande de visite" : "Dossier de location"}
                  </span>
                  <Link to="/annonces/$id" params={{ id: r.listingId }} className="mt-2 block truncate font-semibold hover:text-primary">
                    {r.listingTitle}
                  </Link>
                </div>
                <Button variant="ghost" size="icon" aria-label="Supprimer" onClick={() => removeRequest(r.id)}>
                  <Trash2 />
                </Button>
              </div>
              <dl className="mt-2 space-y-0.5 text-sm text-muted-foreground">
                {r.kind === "visite" ? (
                  <>
                    <div>📅 {new Date(r.data["date"] ?? "").toLocaleDateString("fr-FR")} à {r.data["time"]}</div>
                    <div className="truncate">{r.data["name"]} · {r.data["email"]}</div>
                  </>
                ) : (
                  <>
                    <div className="truncate">{r.data["firstName"]} {r.data["lastName"]} · {r.data["situation"]}</div>
                    <div>Garant : {r.data["guarantor"]}</div>
                    <div>Emménagement : {new Date(r.data["moveIn"] ?? "").toLocaleDateString("fr-FR")}</div>
                  </>
                )}
              </dl>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Envoyée le {new Date(r.createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 font-medium">En attente</span>
              </div>
            </article>
          ))}
        </div>
        {requests.length > 0 && (
          <div className="border-t p-4">
            <Button variant="outline" className="w-full" onClick={() => { clearRequests(); toast("Historique effacé"); }}>
              Tout effacer
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
