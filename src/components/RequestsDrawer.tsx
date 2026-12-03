import { Inbox } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { RequestsList } from "@/components/RequestsList";
import { useRequests } from "@/lib/requests-store";

export function RequestsDrawer() {
  const requests = useRequests();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative h-10 gap-1.5 px-3.5 sm:px-4">
          <Inbox />
          <span className="hidden sm:inline">Mes demandes</span>
          <span className="sm:hidden">Demandes</span>
          {requests.length > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow-md shadow-primary/30 animate-in zoom-in">
              {requests.length}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col gap-0 border-l border-white/30 bg-card/80 p-0 backdrop-blur-2xl sm:max-w-md dark:border-white/10">
        <SheetHeader className="border-b border-border/60 px-6 py-5 text-left">
          <SheetTitle className="font-display text-2xl">Mes demandes</SheetTitle>
          <SheetDescription>Visites et dossiers enregistrés sur cet appareil.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-4">
          <RequestsList />
        </div>
      </SheetContent>
    </Sheet>
  );
}
