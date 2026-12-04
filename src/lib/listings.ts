export type ListingType = "studio" | "appartement" | "colocation";

export interface Roommate {
  name: string;
  age: number;
  occupation: string;
  bio: string;
}

export interface Listing {
  id: string;
  title: string;
  type: ListingType;
  city: string;
  district: string;
  address: string;
  rent: number; // loyer hors charges
  charges: number;
  deposit: number;
  fees: number; // frais d'agence
  surface: number;
  rooms: number;
  floor: string;
  furnished: boolean;
  availableFrom: string; // ISO date
  images: string[];
  amenities: string[];
  description: string;
  transport: string[];
  roommates?: Roommate[];
}

export const EUR_TO_FCFA = 655.957;

export const fcfaFromEur = (amount: number) => Math.round(amount * EUR_TO_FCFA);

export const formatFcfa = (amount: number) => `${Math.round(amount).toLocaleString("fr-FR")} FCFA`;

const I = {
  studio: "/img/studio.jpg",
  salon: "/img/salon.jpg",
  chambre: "/img/chambre.jpg",
  cuisine: "/img/cuisine.jpg",
  facade: "/img/facade.jpg",
};

const listingsEur: Listing[] = [
  {
    id: "studio-marais-paris",
    title: "Studio lumineux au cœur du Marais",
    type: "studio",
    city: "Paris",
    district: "3e – Le Marais",
    address: "Rue de Saintonge, 75003 Paris",
    rent: 890,
    charges: 70,
    deposit: 1780,
    fees: 290,
    surface: 24,
    rooms: 1,
    floor: "4e étage avec ascenseur",
    furnished: true,
    availableFrom: "2027-01-05",
    images: [I.studio, I.cuisine, I.facade],
    amenities: [
      "Wi-Fi fibre",
      "Lave-linge",
      "Parquet",
      "Double vitrage",
      "Cuisine équipée",
      "Ascenseur",
    ],
    description:
      "Studio entièrement rénové, orienté sud, avec parquet en point de Hongrie et grande fenêtre sur cour calme. Coin nuit séparé, cuisine équipée (plaques induction, four, réfrigérateur) et salle d'eau avec douche à l'italienne.",
    transport: ["Métro 8 – Filles du Calvaire (3 min)", "Métro 3 – Temple (6 min)"],
  },
  {
    id: "t3-croix-rousse-lyon",
    title: "T3 familial avec balcon – Croix-Rousse",
    type: "appartement",
    city: "Lyon",
    district: "4e – Croix-Rousse",
    address: "Boulevard de la Croix-Rousse, 69004 Lyon",
    rent: 1150,
    charges: 120,
    deposit: 1150,
    fees: 650,
    surface: 68,
    rooms: 3,
    floor: "2e étage sans ascenseur",
    furnished: false,
    availableFrom: "2026-12-15",
    images: [I.salon, I.cuisine, I.chambre, I.facade],
    amenities: ["Balcon", "Cave", "Chauffage collectif", "Parquet", "Interphone", "Local vélos"],
    description:
      "Bel appartement traversant de 68 m² avec séjour lumineux ouvert sur balcon, deux chambres, cuisine indépendante et salle de bains avec baignoire. Immeuble canut entretenu, proche marché et commerces.",
    transport: ["Métro C – Croix-Rousse (2 min)", "Bus C13 (1 min)"],
  },
  {
    id: "coloc-chartrons-bordeaux",
    title: "Chambre en colocation conviviale – Chartrons",
    type: "colocation",
    city: "Bordeaux",
    district: "Chartrons",
    address: "Rue Notre-Dame, 33000 Bordeaux",
    rent: 480,
    charges: 60,
    deposit: 480,
    fees: 0,
    surface: 14,
    rooms: 4,
    floor: "1er étage",
    furnished: true,
    availableFrom: "2026-12-10",
    images: [I.chambre, I.salon, I.cuisine],
    amenities: [
      "Wi-Fi fibre",
      "Lave-vaisselle",
      "Lave-linge",
      "Terrasse partagée",
      "Ménage parties communes",
      "Bureau",
    ],
    description:
      "Chambre meublée de 14 m² dans une maison bordelaise de 110 m² partagée à 4. Grand salon, cuisine entièrement équipée et terrasse ensoleillée. Ambiance détendue, dîners partagés le dimanche.",
    transport: ["Tram B – Chartrons (4 min)", "V³ station au pied de l'immeuble"],
    roommates: [
      {
        name: "Camille",
        age: 26,
        occupation: "UX designer",
        bio: "Amatrice de yoga et de brunchs, souvent en télétravail le lundi.",
      },
      {
        name: "Yanis",
        age: 24,
        occupation: "Étudiant en master d'œnologie",
        bio: "Cuisinier du dimanche, toujours partant pour une sortie vélo.",
      },
      {
        name: "Léa",
        age: 28,
        occupation: "Infirmière",
        bio: "Horaires décalés, calme et organisée, adore les jeux de société.",
      },
    ],
  },
  {
    id: "studio-capitole-toulouse",
    title: "Studio étudiant à 5 min du Capitole",
    type: "studio",
    city: "Toulouse",
    district: "Capitole",
    address: "Rue du Taur, 31000 Toulouse",
    rent: 520,
    charges: 45,
    deposit: 1040,
    fees: 200,
    surface: 19,
    rooms: 1,
    floor: "3e étage",
    furnished: true,
    availableFrom: "2027-02-01",
    images: [I.studio, I.facade],
    amenities: ["Wi-Fi", "Kitchenette", "Mezzanine", "Poutres apparentes", "Digicode"],
    description:
      "Charmant studio sous les toits avec poutres apparentes et mezzanine. Idéal étudiant, éligible APL. Kitchenette équipée, salle d'eau avec WC.",
    transport: ["Métro A – Capitole (5 min)", "Université Toulouse 1 (8 min à pied)"],
  },
  {
    id: "t2-vieux-port-marseille",
    title: "T2 vue mer – Vieux-Port",
    type: "appartement",
    city: "Marseille",
    district: "2e – Le Panier",
    address: "Quai du Port, 13002 Marseille",
    rent: 920,
    charges: 80,
    deposit: 920,
    fees: 480,
    surface: 45,
    rooms: 2,
    floor: "5e étage avec ascenseur",
    furnished: false,
    availableFrom: "2027-01-15",
    images: [I.salon, I.chambre, I.cuisine],
    amenities: ["Vue mer", "Climatisation", "Ascenseur", "Cuisine équipée", "Gardien"],
    description:
      "Appartement de 45 m² avec vue dégagée sur le Vieux-Port. Séjour avec cuisine ouverte, chambre avec placards, salle d'eau moderne. Résidence sécurisée avec gardien.",
    transport: ["Métro 1 – Vieux-Port (4 min)", "Navette maritime (2 min)"],
  },
  {
    id: "coloc-batignolles-paris",
    title: "Grande chambre dans coloc design – Batignolles",
    type: "colocation",
    city: "Paris",
    district: "17e – Batignolles",
    address: "Rue des Dames, 75017 Paris",
    rent: 750,
    charges: 90,
    deposit: 750,
    fees: 0,
    surface: 16,
    rooms: 3,
    floor: "6e étage avec ascenseur",
    furnished: true,
    availableFrom: "2026-12-20",
    images: [I.chambre, I.salon, I.cuisine, I.facade],
    amenities: [
      "Wi-Fi fibre",
      "Salle de bain privative",
      "Lave-linge",
      "Sèche-linge",
      "Ascenseur",
      "Balcon filant",
    ],
    description:
      "Chambre de 16 m² avec salle de bain privative dans un appartement de 85 m² entièrement rénové par un architecte. Séjour avec balcon filant, cuisine américaine. Colocation à 3, assurance et abonnements inclus.",
    transport: ["Métro 2 – Rome (3 min)", "Ligne 14 – Pont Cardinet (8 min)"],
    roommates: [
      {
        name: "Hugo",
        age: 29,
        occupation: "Développeur web",
        bio: "Fan de jazz et de cuisine italienne, rarement à la maison le week-end.",
      },
      {
        name: "Inès",
        age: 27,
        occupation: "Chargée de communication",
        bio: "Sociable, coureuse matinale, aime organiser des soirées films.",
      },
    ],
  },
  {
    id: "t4-ile-de-nantes",
    title: "T4 contemporain – Île de Nantes",
    type: "appartement",
    city: "Nantes",
    district: "Île de Nantes",
    address: "Boulevard de la Prairie au Duc, 44200 Nantes",
    rent: 1290,
    charges: 140,
    deposit: 1290,
    fees: 780,
    surface: 86,
    rooms: 4,
    floor: "3e étage avec ascenseur",
    furnished: false,
    availableFrom: "2027-03-01",
    images: [I.salon, I.cuisine, I.chambre],
    amenities: ["Parking", "Terrasse", "Ascenseur", "BBC", "Cuisine équipée", "Local vélos"],
    description:
      "Appartement récent basse consommation avec terrasse de 12 m². Trois chambres, séjour double, cuisine ouverte équipée, place de parking en sous-sol.",
    transport: ["Busway 4 – Île de Nantes (3 min)", "Gare SNCF (12 min à vélo)"],
  },
  {
    id: "coloc-wazemmes-lille",
    title: "Chambre en coloc étudiante – Wazemmes",
    type: "colocation",
    city: "Lille",
    district: "Wazemmes",
    address: "Rue des Sarrazins, 59000 Lille",
    rent: 410,
    charges: 50,
    deposit: 410,
    fees: 0,
    surface: 12,
    rooms: 5,
    floor: "Maison",
    furnished: true,
    availableFrom: "2027-01-02",
    images: [I.chambre, I.cuisine, I.salon],
    amenities: ["Wi-Fi", "Jardin", "Lave-linge", "Cuisine équipée", "Bureau"],
    description:
      "Maison lilloise typique partagée à 5 avec jardin. Chambre meublée de 12 m², deux salles de bains, grande cuisine conviviale. À deux pas du marché de Wazemmes.",
    transport: ["Métro 1 – Gambetta (5 min)", "Université Lille (15 min)"],
    roommates: [
      {
        name: "Théo",
        age: 21,
        occupation: "Étudiant en droit",
        bio: "Calme en semaine, joue de la guitare (avec casque !).",
      },
      {
        name: "Sarah",
        age: 22,
        occupation: "Étudiante en architecture",
        bio: "Créative, passionnée de plantes et de photo argentique.",
      },
      {
        name: "Malik",
        age: 23,
        occupation: "Alternant en marketing",
        bio: "Sportif, s'occupe volontiers du potager.",
      },
      {
        name: "Chloé",
        age: 20,
        occupation: "Étudiante en médecine",
        bio: "Studieuse mais toujours là pour un café.",
      },
    ],
  },
  {
    id: "studio-sainte-anne-rennes",
    title: "Studio cosy près de Sainte-Anne",
    type: "studio",
    city: "Rennes",
    district: "Centre – Sainte-Anne",
    address: "Rue de la Chalotais, 35000 Rennes",
    rent: 480,
    charges: 40,
    deposit: 960,
    fees: 220,
    surface: 18,
    rooms: 1,
    floor: "2e étage",
    furnished: true,
    availableFrom: "2027-01-10",
    images: [I.studio, I.cuisine, I.facade],
    amenities: ["Wi-Fi fibre", "Kitchenette", "Lave-linge", "Parquet", "Digicode"],
    description:
      "Petit studio bien agencé au calme, à deux pas de la place Sainte-Anne. Kitchenette avec plaques et réfrigérateur, salle d'eau avec douche, rangements intégrés. Idéal pour un étudiant ou un jeune actif.",
    transport: ["Métro A – Sainte-Anne (3 min)", "Gare de Rennes (10 min à pied)"],
  },
  {
    id: "t2-antigone-montpellier",
    title: "T2 lumineux – Antigone",
    type: "appartement",
    city: "Montpellier",
    district: "Antigone",
    address: "Avenue du Pirée, 34000 Montpellier",
    rent: 720,
    charges: 70,
    deposit: 720,
    fees: 420,
    surface: 42,
    rooms: 2,
    floor: "4e étage avec ascenseur",
    furnished: false,
    availableFrom: "2027-02-01",
    images: [I.salon, I.chambre, I.cuisine],
    amenities: ["Balcon", "Ascenseur", "Climatisation", "Cuisine équipée", "Parking"],
    description:
      "Appartement de 42 m² exposé sud avec balcon et vue dégagée sur les jardins d'Antigone. Séjour avec cuisine ouverte, chambre avec placard, salle de bains. Place de parking en sous-sol incluse.",
    transport: ["Tram 1 – Antigone (2 min)", "Tram 4 – Place de l'Europe (6 min)"],
  },
  {
    id: "coloc-krutenau-strasbourg",
    title: "Chambre meublée – Krutenau",
    type: "colocation",
    city: "Strasbourg",
    district: "Krutenau",
    address: "Rue de Zurich, 67000 Strasbourg",
    rent: 450,
    charges: 55,
    deposit: 450,
    fees: 0,
    surface: 15,
    rooms: 4,
    floor: "2e étage sans ascenseur",
    furnished: true,
    availableFrom: "2026-12-18",
    images: [I.chambre, I.salon, I.cuisine],
    amenities: ["Wi-Fi fibre", "Lave-vaisselle", "Lave-linge", "Bureau", "Cave", "Local vélos"],
    description:
      "Chambre de 15 m² dans un appartement lumineux de 90 m² au cœur de la Krutenau. Cuisine équipée, salon spacieux et deux salles de bains. Colocation à 4, ambiance tranquille et respectueuse.",
    transport: ["Tram B – Krutenau (3 min)", "Université de Strasbourg (8 min)"],
    roommates: [
      {
        name: "Élodie",
        age: 25,
        occupation: "Chargée de projet culturel",
        bio: "Sort souvent au théâtre, adore cuisiner des plats veggie à partager.",
      },
      {
        name: "Maxence",
        age: 27,
        occupation: "Doctorant en histoire",
        bio: "Plutôt discret, passe ses week-ends à la bibliothèque ou à vélo.",
      },
      {
        name: "Nour",
        age: 23,
        occupation: "Étudiante en design",
        bio: "Créative et sociable, toujours partante pour un marché ou une expo.",
      },
    ],
  },
  {
    id: "studio-port-nice",
    title: "Studio avec vue – Quartier du Port",
    type: "studio",
    city: "Nice",
    district: "Port",
    address: "Rue Bavastro, 06300 Nice",
    rent: 690,
    charges: 60,
    deposit: 1380,
    fees: 350,
    surface: 22,
    rooms: 1,
    floor: "3e étage avec ascenseur",
    furnished: true,
    availableFrom: "2027-01-20",
    images: [I.studio, I.cuisine, I.facade],
    amenities: ["Climatisation", "Wi-Fi", "Cuisine équipée", "Ascenseur", "Vue mer"],
    description:
      "Studio meublé de 22 m² avec balconnet et vue sur les toits du Port. Climatisation, cuisine équipée et salle d'eau récente. Immeuble bien entretenu, à quelques minutes de la promenade.",
    transport: ["Tram 2 – Port Lympia (4 min)", "Ligne d'azur 30 (1 min)"],
  },
  {
    id: "t3-championnet-grenoble",
    title: "T3 avec balcon – Championnet",
    type: "appartement",
    city: "Grenoble",
    district: "Championnet",
    address: "Rue de Strasbourg, 38000 Grenoble",
    rent: 940,
    charges: 110,
    deposit: 940,
    fees: 540,
    surface: 63,
    rooms: 3,
    floor: "1er étage",
    furnished: false,
    availableFrom: "2027-02-15",
    images: [I.salon, I.chambre, I.cuisine, I.facade],
    amenities: ["Balcon", "Cave", "Chauffage individuel", "Parquet", "Interphone"],
    description:
      "Appartement de 63 m² traversant avec balcon côté cour. Deux chambres, séjour avec parquet, cuisine indépendante et salle de bains. Chauffage individuel récent, charges maîtrisées.",
    transport: ["Tram E – Vallier Catane (4 min)", "Gare de Grenoble (12 min à pied)"],
  },
  {
    id: "coloc-lafayette-angers",
    title: "Chambre en colocation – Lafayette",
    type: "colocation",
    city: "Angers",
    district: "Lafayette",
    address: "Rue de la Roë, 49000 Angers",
    rent: 390,
    charges: 45,
    deposit: 390,
    fees: 0,
    surface: 13,
    rooms: 3,
    floor: "Maison",
    furnished: true,
    availableFrom: "2027-01-05",
    images: [I.chambre, I.cuisine, I.salon],
    amenities: ["Wi-Fi", "Jardin", "Lave-linge", "Cuisine équipée", "Bureau"],
    description:
      "Chambre meublée de 13 m² dans une maison de ville avec jardin. Cuisine conviviale, salon partagé et deux salles d'eau. Colocation à 3, idéale pour un premier logement à Angers.",
    transport: ["Tram A – Lafayette (2 min)", "Gare d'Angers Saint-Laud (9 min)"],
    roommates: [
      {
        name: "Quentin",
        age: 24,
        occupation: "Alternant en informatique",
        bio: "Geek assumé, bricoleur du dimanche et grand amateur de jeux de plateau.",
      },
      {
        name: "Amandine",
        age: 26,
        occupation: "Professeure des écoles",
        bio: "Organisée et de bonne humeur, profite du jardin dès qu'il fait beau.",
      },
    ],
  },
  {
    id: "studio-pouilly-dijon",
    title: "Studio rénové – Pouilly",
    type: "studio",
    city: "Dijon",
    district: "Pouilly",
    address: "Rue du Docteur Lavalle, 21000 Dijon",
    rent: 455,
    charges: 35,
    deposit: 910,
    fees: 200,
    surface: 20,
    rooms: 1,
    floor: "3e étage",
    furnished: true,
    availableFrom: "2027-03-01",
    images: [I.studio, I.facade],
    amenities: ["Wi-Fi", "Kitchenette", "Lave-linge", "Double vitrage", "Digicode"],
    description:
      "Studio entièrement rénové avec kitchenette équipée et coin nuit bien séparé. Double vitrage, chauffage individuel et rangements optimisés. À proximité immédiate du tram et des commerces.",
    transport: ["Tram T2 – Pouilly (1 min)", "Université de Bourgogne (10 min)"],
  },
  {
    id: "t2-cathedrale-reims",
    title: "T2 proche cathédrale",
    type: "appartement",
    city: "Reims",
    district: "Centre – Cathédrale",
    address: "Rue Libergier, 51100 Reims",
    rent: 680,
    charges: 65,
    deposit: 680,
    fees: 380,
    surface: 40,
    rooms: 2,
    floor: "2e étage avec ascenseur",
    furnished: false,
    availableFrom: "2027-02-10",
    images: [I.salon, I.chambre, I.cuisine],
    amenities: ["Ascenseur", "Cave", "Cuisine équipée", "Parquet", "Interphone"],
    description:
      "Charmant T2 au centre-ville, à deux pas de la cathédrale et de la place Drouet-d'Erlon. Séjour avec parquet, cuisine équipée, chambre calme côté cour et cave en sous-sol.",
    transport: ["Tram B – Opéra (3 min)", "Gare de Reims (8 min à pied)"],
  },
];

export const listings: Listing[] = listingsEur.map((listing) => ({
  ...listing,
  rent: fcfaFromEur(listing.rent),
  charges: fcfaFromEur(listing.charges),
  deposit: fcfaFromEur(listing.deposit),
  fees: fcfaFromEur(listing.fees),
}));

export const cities = Array.from(new Set(listings.map((l) => l.city))).sort();

export const typeLabels: Record<ListingType, string> = {
  studio: "Studio",
  appartement: "Appartement",
  colocation: "Colocation",
};

export const totalRent = (l: Listing) => l.rent + l.charges;

export const getListing = (id: string) => listings.find((l) => l.id === id);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export type SortKey = "recommande" | "price-asc" | "price-desc" | "surface-desc" | "available-asc";

export const sortLabels: Record<SortKey, string> = {
  recommande: "Recommandés",
  "price-asc": "Prix croissant",
  "price-desc": "Prix décroissant",
  "surface-desc": "Plus grande surface",
  "available-asc": "Disponibilité la plus proche",
};

export const isSortKey = (value: unknown): value is SortKey =>
  typeof value === "string" && value in sortLabels;

export interface Filters {
  q?: string;
  city?: string;
  type?: string;
  maxBudget?: number;
  availableBy?: string;
  furnished?: boolean;
  sort?: SortKey;
  page?: number;
}

export function filterListings(all: Listing[], f: Filters): Listing[] {
  return all.filter((l) => {
    if (f.city && l.city !== f.city) return false;
    if (f.type && l.type !== f.type) return false;
    if (f.maxBudget && totalRent(l) > f.maxBudget) return false;
    if (f.availableBy && l.availableFrom > f.availableBy) return false;
    if (f.furnished && !l.furnished) return false;
    if (f.q) {
      const q = f.q.toLowerCase();
      if (!`${l.title} ${l.city} ${l.district}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

export function sortListings(all: Listing[], sort: SortKey = "recommande"): Listing[] {
  const next = [...all];
  switch (sort) {
    case "price-asc":
      return next.sort((a, b) => totalRent(a) - totalRent(b));
    case "price-desc":
      return next.sort((a, b) => totalRent(b) - totalRent(a));
    case "surface-desc":
      return next.sort((a, b) => b.surface - a.surface);
    case "available-asc":
      return next.sort((a, b) => a.availableFrom.localeCompare(b.availableFrom));
    default:
      return next;
  }
}
