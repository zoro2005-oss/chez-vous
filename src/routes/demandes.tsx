import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Inbox, Sparkles } from "lucide-react";
import { RequestsList } from "@/components/RequestsList";
import { Button } from "@/components/ui/button";
import { useRequests } from "@/lib/requests-store";

export const Route = createFileRoute("/demandes")({
  head: () => ({
    meta: [
      { title: "Mes demandes — Nido" },
      {
        name: "description",
        content: "Retrouvez vos demandes de visite et vos dossiers enregistrés localement.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: RequestsPage,
});

function RequestsPage() {
  const requests = useRequests();

  return (
    <div className="mx-auto max-w-3xl px-3 pb-16 pt-5 sm:px-5">
      <Link
        to="/"
        className="glass-subtle mb-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Toutes les annonces
      </Link>

      <div className="glass mb-6 rounded-[2rem] p-6 sm:p-8">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          <Inbox className="size-3.5" /> Votre suivi
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Mes demandes
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {requests.length} demande{requests.length > 1 ? "s" : ""} enregistrée
          {requests.length > 1 ? "s" : ""} uniquement sur cet appareil. Aucune donnée n'est envoyée.
        </p>
      </div>

      <div className="glass rounded-[2rem] p-4 sm:p-6">
        <RequestsList />
      </div>

      {requests.length > 0 && (
        <div className="mt-4 text-center">
          <Button variant="ghost" asChild>
            <Link to="/">
              <Sparkles /> Découvrir plus d'annonces
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
