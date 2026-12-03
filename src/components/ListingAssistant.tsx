import { useState, type FormEvent } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { answerListingQuestion } from "@/lib/listing-assistant";
import type { Listing } from "@/lib/listings";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const suggestions = [
  "Quel est le loyer ?",
  "Quels transports à proximité ?",
  "Est-ce meublé ?",
  "Qui sont les colocs ?",
];

export function ListingAssistant({ listing }: { listing: Listing }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const response = answerListingQuestion(trimmed, listing);
    setMessages((previous) =>
      [
        ...previous,
        { id: crypto.randomUUID(), role: "user" as const, text: trimmed },
        { id: crypto.randomUUID(), role: "assistant" as const, text: response.answer },
      ].slice(-8),
    );
    setQuestion("");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    ask(question);
  };

  return (
    <section className="glass rounded-[2rem] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Sparkles className="size-3.5" /> Assistant Nido
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            Une question sur ce logement ?
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Réponses générées localement à partir des données de l'annonce, sans appel réseau.
          </p>
        </div>
        <span className="grid size-11 place-items-center rounded-full bg-primary/15 text-primary">
          <Bot className="size-5" />
        </span>
      </div>

      <div className="mt-4 max-h-80 space-y-2 overflow-y-auto" aria-live="polite">
        {messages.length === 0 ? (
          <p className="glass-subtle rounded-2xl p-4 text-sm text-muted-foreground">
            Bonjour ! Je peux vous renseigner sur le loyer, la surface, la disponibilité, les
            transports, les équipements, la caution ou la colocation.
          </p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "max-w-[92%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                message.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "glass-subtle text-foreground",
              )}
            >
              {message.text}
            </div>
          ))
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => ask(suggestion)}
            className="rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-3 flex gap-2">
        <label className="flex-1">
          <span className="sr-only">Votre question sur l'annonce</span>
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Écrivez votre question…"
            className="field h-10 text-sm"
          />
        </label>
        <button
          type="submit"
          aria-label="Envoyer la question"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
        >
          <Send className="size-4" />
        </button>
      </form>
    </section>
  );
}
