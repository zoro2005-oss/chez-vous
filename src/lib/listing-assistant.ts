import { formatDate, formatFcfa, totalRent, type Listing } from "./listings";
import { normalizeText } from "./natural-search";

export type AssistantIntent =
  | "loyer"
  | "surface"
  | "disponibilite"
  | "meuble"
  | "transport"
  | "quartier"
  | "colocation"
  | "equipements"
  | "caution"
  | "frais"
  | "visite"
  | "dossier"
  | "description"
  | "animaux"
  | "general";

export interface AssistantAnswer {
  intent: AssistantIntent;
  answer: string;
}

function has(norm: string, pattern: RegExp): boolean {
  return pattern.test(norm);
}

/** Répond par règles à partir des seules données de l'annonce. */
export function answerListingQuestion(question: string, listing: Listing): AssistantAnswer {
  const norm = normalizeText(question);

  if (has(norm, /\b(visite|visiter|rendez-vous|creneau|reserver)\b/)) {
    return {
      intent: "visite",
      answer:
        "Vous pouvez réserver un créneau fictif dans l'onglet « Demander une visite ». Choisissez un jour et une heure disponibles, puis laissez vos coordonnées : la demande apparaîtra dans « Mes demandes ».",
    };
  }

  if (has(norm, /\b(dossier|candidature|candidater|postuler|garant)\b/)) {
    return {
      intent: "dossier",
      answer:
        "L'onglet « Déposer un dossier » vous permet de saisir votre situation, vos revenus, votre garant et votre date d'emménagement. Le dossier reste enregistré uniquement sur cet appareil.",
    };
  }

  if (has(norm, /\b(caution|depot|garantie)\b/)) {
    return {
      intent: "caution",
      answer: `Le dépôt de garantie demandé est de ${formatFcfa(listing.deposit)}. En ajoutant le premier loyer et les frais d'agence, prévoyez environ ${formatFcfa(totalRent(listing) + listing.deposit + listing.fees)} à l'entrée.`,
    };
  }

  if (has(norm, /\b(frais|agence|commission)\b/)) {
    return {
      intent: "frais",
      answer: listing.fees
        ? `Les frais d'agence indiqués sont de ${formatFcfa(listing.fees)}.`
        : "Cette annonce ne mentionne aucun frais d'agence.",
    };
  }

  if (has(norm, /\b(loyer|prix|cout|charge|charges|budget|mensualite)\b/)) {
    return {
      intent: "loyer",
      answer: `Le loyer est de ${formatFcfa(totalRent(listing))} par mois charges comprises, soit ${formatFcfa(listing.rent)} hors charges + ${formatFcfa(listing.charges)} de charges.`,
    };
  }

  if (has(norm, /\b(surface|m2|metre|metres|superficie|taille)\b/)) {
    return {
      intent: "surface",
      answer: `Le logement fait ${listing.surface} m² avec ${listing.rooms} pièce${listing.rooms > 1 ? "s" : ""}. Il se situe au ${listing.floor.toLowerCase()}.`,
    };
  }

  if (has(norm, /\b(dispo|disponible|disponibilite|quand|date|libre)\b/)) {
    return {
      intent: "disponibilite",
      answer: `Le logement est disponible à partir du ${formatDate(listing.availableFrom)}.`,
    };
  }

  if (has(norm, /\b(meuble|meubles|meublee|ameublement|vide)\b/)) {
    return {
      intent: "meuble",
      answer: listing.furnished
        ? "Le logement est meublé et prêt à vivre."
        : "Le logement est loué vide : prévoyez d'apporter vos meubles.",
    };
  }

  if (has(norm, /\b(transports?|metro|bus|tram|gare|velo|mobilite)\b/)) {
    return {
      intent: "transport",
      answer: `À proximité : ${listing.transport.join(" · ")}.`,
    };
  }

  if (has(norm, /\b(quartier|ville|adresse|localisation|situe|se trouve|ou est)\b/)) {
    return {
      intent: "quartier",
      answer: `Le logement se trouve à ${listing.address}, dans le quartier ${listing.district} à ${listing.city}.`,
    };
  }

  if (has(norm, /\b(colocs?|colocations?|colocataires?|roommates?|chambres?)\b/)) {
    if (listing.roommates && listing.roommates.length > 0) {
      const names = listing.roommates
        .map((roommate) => `${roommate.name} (${roommate.age} ans, ${roommate.occupation})`)
        .join(", ");
      return {
        intent: "colocation",
        answer: `Vous partageriez le logement avec ${names}. Leurs présentations complètes sont affichées dans la section « Vos futurs colocs ».`,
      };
    }
    return {
      intent: "colocation",
      answer: "Ce logement n'est pas une colocation : il n'y a pas de colocataires associés.",
    };
  }

  if (has(norm, /\b(equipement|equipements|lave|cuisine|wifi|balcon|ascenseur|parquet|clim)\b/)) {
    return {
      intent: "equipements",
      answer: `Les équipements inclus sont : ${listing.amenities.join(", ")}.`,
    };
  }

  if (has(norm, /\b(animaux|animal|chien|chat|fumeur|fumer|tabac)\b/)) {
    return {
      intent: "animaux",
      answer:
        "L'annonce ne précise pas si les animaux ou le tabac sont acceptés. Le mieux est de le demander lors de la visite.",
    };
  }

  if (has(norm, /\b(description|resume|presente|presentation|details)\b/)) {
    return { intent: "description", answer: listing.description };
  }

  return {
    intent: "general",
    answer: `${listing.title} est un ${listing.type === "colocation" ? "logement en colocation" : listing.type} de ${listing.surface} m² à ${listing.city}, à ${formatFcfa(totalRent(listing))} par mois charges comprises, disponible le ${formatDate(listing.availableFrom)}. Posez-moi une question sur le loyer, les transports, les équipements ou la colocation.`,
  };
}
