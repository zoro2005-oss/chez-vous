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

const I = {
  studio: "/img/studio.jpg",
  salon: "/img/salon.jpg",
  chambre: "/img/chambre.jpg",
  cuisine: "/img/cuisine.jpg",
  facade: "/img/facade.jpg",
};

export const listings: Listing[] = [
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
    amenities: ["Wi-Fi fibre", "Lave-linge", "Parquet", "Double vitrage", "Cuisine équipée", "Ascenseur"],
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
    amenities: ["Wi-Fi fibre", "Lave-vaisselle", "Lave-linge", "Terrasse partagée", "Ménage parties communes", "Bureau"],
    description:
      "Chambre meublée de 14 m² dans une maison bordelaise de 110 m² partagée à 4. Grand salon, cuisine entièrement équipée et terrasse ensoleillée. Ambiance détendue, dîners partagés le dimanche.",
    transport: ["Tram B – Chartrons (4 min)", "V³ station au pied de l'immeuble"],
    roommates: [
      { name: "Camille", age: 26, occupation: "UX designer", bio: "Amatrice de yoga et de brunchs, souvent en télétravail le lundi." },
      { name: "Yanis", age: 24, occupation: "Étudiant en master d'œnologie", bio: "Cuisinier du dimanche, toujours partant pour une sortie vélo." },
      { name: "Léa", age: 28, occupation: "Infirmière", bio: "Horaires décalés, calme et organisée, adore les jeux de société." },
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
    amenities: ["Wi-Fi fibre", "Salle de bain privative", "Lave-linge", "Sèche-linge", "Ascenseur", "Balcon filant"],
    description:
      "Chambre de 16 m² avec salle de bain privative dans un appartement de 85 m² entièrement rénové par un architecte. Séjour avec balcon filant, cuisine américaine. Colocation à 3, assurance et abonnements inclus.",
    transport: ["Métro 2 – Rome (3 min)", "Ligne 14 – Pont Cardinet (8 min)"],
    roommates: [
      { name: "Hugo", age: 29, occupation: "Développeur web", bio: "Fan de jazz et de cuisine italienne, rarement à la maison le week-end." },
      { name: "Inès", age: 27, occupation: "Chargée de communication", bio: "Sociable, coureuse matinale, aime organiser des soirées films." },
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
      { name: "Théo", age: 21, occupation: "Étudiant en droit", bio: "Calme en semaine, joue de la guitare (avec casque !)." },
      { name: "Sarah", age: 22, occupation: "Étudiante en architecture", bio: "Créative, passionnée de plantes et de photo argentique." },
      { name: "Malik", age: 23, occupation: "Alternant en marketing", bio: "Sportif, s'occupe volontiers du potager." },
      { name: "Chloé", age: 20, occupation: "Étudiante en médecine", bio: "Studieuse mais toujours là pour un café." },
    ],
  },
];

export const cities = Array.from(new Set(listings.map((l) => l.city))).sort();

export const typeLabels: Record<ListingType, string> = {
  studio: "Studio",
  appartement: "Appartement",
  colocation: "Colocation",
};

export const totalRent = (l: Listing) => l.rent + l.charges;

export const getListing = (id: string) => listings.find((l) => l.id === id);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export const euro = (n: number) => `${n.toLocaleString("fr-FR")} €`;

export interface Filters {
  q?: string;
  city?: string;
  type?: string;
  maxBudget?: number;
  availableBy?: string;
  furnished?: boolean;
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
