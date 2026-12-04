# Chez Vous — Nido

Site immobilier de démonstration dédié à la **location et à la colocation**, entièrement **front-end** : aucune API, aucun serveur métier, aucune base de données. Toutes les actions utilisateur (favoris, recherches sauvegardées, demandes de visite, dossiers) sont simulées et conservées dans le `localStorage` du navigateur.

> Projet construit avec [Lovable](https://lovable.dev) — édition possible dans le [projet Lovable](https://lovable.dev/projects/b0459bd9-5afa-4eae-98c1-33befe3d7689).

---

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Pages et routes](#pages-et-routes)
- [Données et stockage local](#données-et-stockage-local)
- [Design et expérience](#design-et-expérience)
- [Accessibilité et SEO](#accessibilité-et-seo)
- [Stack technique](#stack-technique)
- [Structure du projet](#structure-du-projet)
- [Démarrage](#démarrage)
- [Scripts disponibles](#scripts-disponibles)
- [Tests et qualité](#tests-et-qualité)
- [Limites de la démo](#limites-de-la-démo)

---

## Aperçu

Chez Vous / Nido permet de :

- parcourir **16 annonces réalistes** (studios, appartements, colocations) réparties dans plusieurs villes françaises ;
- filtrer et trier les résultats, avec des filtres conservés dans l'URL pour être partageables ;
- consulter une fiche complète : galerie photo, loyer et charges, équipements, transports, carte, profil des colocataires ;
- enregistrer des logements en favoris ;
- envoyer une **demande de visite** ou **déposer un dossier** de location ;
- retrouver et gérer ces demandes depuis un tiroir ou la page « Mes demandes » ;
- décrire sa recherche en langage naturel et sauvegarder des veilles avec compteur de nouveautés ;
- réserver des créneaux de visite fictifs et simuler le coût réel mensuel d'un logement ;
- poser des questions à un assistant local sur une annonce et calculer sa compatibilité avec une colocation ;
- basculer entre thème clair et sombre.

Tout fonctionne sans compte et sans connexion réseau (hors chargement de la carte Google Maps et des polices).

---

## Fonctionnalités

### Catalogue et recherche

- **16 annonces** dans `src/lib/listings.ts` : Paris, Lyon, Bordeaux, Toulouse, Marseille, Nantes, Lille, Rennes, Montpellier, Strasbourg, Nice, Grenoble, Angers, Dijon et Reims.
- Trois types de biens : `studio`, `appartement`, `colocation`.
- Données détaillées : loyer hors charges, charges, dépôt de garantie, frais d'agence, surface, nombre de pièces, étage, meublé, date de disponibilité, équipements, transports et description.
- Profils de colocataires (prénom, âge, métier, présentation) pour les colocations.
- Photos générées et stockées dans `public/img` (`studio.jpg`, `salon.jpg`, `chambre.jpg`, `cuisine.jpg`, `facade.jpg`).

### Filtres et tri

Les filtres sont stockés dans les paramètres de recherche de l'URL de la page d'accueil :

| Paramètre     | Rôle                                                 |
| ------------- | ---------------------------------------------------- |
| `q`           | Recherche dans le titre, la ville et le quartier     |
| `city`        | Ville                                                |
| `type`        | Type de bien (`studio`, `appartement`, `colocation`) |
| `maxBudget`   | Loyer maximum charges comprises, en FCFA             |
| `availableBy` | Disponible avant une date                            |
| `furnished`   | Meublé uniquement                                    |
| `sort`        | Ordre de tri                                         |

Tris disponibles :

- Recommandés (ordre d'origine)
- Prix croissant / décroissant (charges comprises)
- Plus grande surface
- Disponibilité la plus proche

L'interface affiche des **chips de filtres actifs** avec suppression individuelle, un bouton « Tout effacer » et un compteur de résultats.

### Recherche en langage naturel

- Zone de recherche libre sur l'accueil : « studio meublé à Paris moins de 590 000 FCFA disponible en janvier ».
- Parsing **100 % local** dans `src/lib/natural-search.ts`, sans IA ni appel réseau.
- Détection des villes, types de biens, budgets, meublé et disponibilités (mois, année, date ISO, « immédiatement »).
- Les mots non reconnus deviennent des mots-clés (`q`) et les critères reconnus sont affichés sous forme de chips.
- Le tri courant est conservé lors de l'application d'une recherche naturelle.

### Recherches sauvegardées

- Bouton « Sauvegarder cette recherche » sur l'accueil.
- Store local `nido:saved-searches` basé sur `useSyncExternalStore`.
- Compteur de **nouvelles annonces** correspondant aux filtres depuis le dernier marquage comme vu.
- Actions : appliquer, marquer comme vu, supprimer.

### Favoris

- Bouton cœur sur chaque carte et sur la fiche annonce.
- Page dédiée `/favoris` avec état vide, compteur et action « Tout retirer ».
- Icône cœur remplie et badge de compteur dans la navigation mobile.

### Demandes de visite et dossiers

Deux formulaires sont disponibles sur chaque fiche :

1. **Demander une visite**
   - Créneaux fictifs proposés sur plusieurs jours, avec horaires déjà réservés désactivés.
   - Date et heure personnalisables, nom, e-mail, téléphone, message facultatif.
2. **Déposer un dossier**
   - Identité, e-mail, téléphone, situation professionnelle, revenus, garant, date d'emménagement, consentement obligatoire.

Les réservations utilisent le store de demandes (`nido:requests`) : un créneau réservé devient indisponible pour les autres demandes de la même annonce. La logique de créneaux est centralisée dans `src/lib/visit-slots.ts`.

Comportement :

- Validation avec **Zod** et messages d'erreur en français.
- Validation réactive après la première tentative d'envoi.
- Toast de succès ou d'erreur via **Sonner**.
- Réinitialisation du formulaire après envoi.
- Enregistrement immédiat dans le store local des demandes.
- Vérification anti-double réservation au moment de l'envoi.

### Assistant local et outils de décision

Sur chaque fiche annonce :

- **Assistant Nido** : réponses par règles à partir des données de l'annonce (loyer, charges, surface, disponibilité, transports, équipements, caution, colocation, animaux, visite, dossier). Aucun appel réseau.
- **Simulateur de coût mensuel** : loyer + charges + estimations (électricité, eau, internet, assurance), total, reste à vivre, taux d'effort et salaire recommandé selon la règle des 33 %.
- **Score de compatibilité colocataire** (colocations uniquement) : profil utilisateur (âge, budget, sociabilité, rangement, rythme) comparé aux colocataires avec pondération budget 30 %, âge 20 %, ambiance 20 %, rythme 15 %, rangement 15 %. Score indicatif sur 100 avec détail par critère.

### Suivi des demandes

- Tiroir « Mes demandes » accessible depuis l'en-tête.
- Page dédiée `/demandes`.
- Liste typée : demandes de visite et dossiers de location.
- Affichage de l'annonce concernée, de la date, des coordonnées ou des informations du dossier, et de la date d'envoi.
- Suppression unitaire et bouton « Tout effacer ».

### Navigation et thème

- En-tête glass avec logo, liens, sélecteur de thème et tiroir des demandes.
- **Navigation mobile fixe** : Accueil, Recherche, Favoris, Demandes, avec badges.
- Thème clair/sombre :
  - bouton dédié ;
  - préférence système par défaut ;
  - persistance dans `localStorage` ;
  - script inline anti-flash au chargement ;
  - synchronisation entre onglets via l'événement `storage`.

---

## Pages et routes

| Route           | Description                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------- |
| `/`             | Accueil, hero, recherche naturelle, filtres, recherches sauvegardées, résultats, tri, FAQ                       |
| `/annonces/$id` | Fiche annonce : galerie, infos, équipements, transports, carte, assistant, simulateur, score coloc, formulaires |
| `/favoris`      | Logements enregistrés localement                                                                                |
| `/demandes`     | Demandes de visite et dossiers enregistrés localement                                                           |
| 404 / erreur    | Pages dédiées en français avec retour à l'accueil                                                               |

---

## Données et stockage local

Aucune requête métier n'est envoyée. Les stores utilisent `useSyncExternalStore` et écoutent l'événement `storage` pour rester cohérents entre onglets.

| Clé `localStorage`    | Contenu                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `nido:theme`          | `"light"` ou `"dark"`                                                                                                   |
| `nido:favorites`      | Tableau d'identifiants d'annonces                                                                                       |
| `nido:saved-searches` | Recherches sauvegardées, filtres, identifiants connus et date de création                                               |
| `nido:requests`       | Demandes typées `visite` ou `dossier`, avec `id` et `createdAt` ; les visites servent aussi de réservations de créneaux |

Types principaux dans `src/lib/requests-store.ts` :

```ts
type NewRequest =
  | { kind: "visite"; listingId: string; listingTitle: string; data: VisitRequestData }
  | { kind: "dossier"; listingId: string; listingTitle: string; data: ApplicationRequestData };
```

Conséquences :

- les données sont propres à chaque navigateur et à chaque appareil ;
- vider les données du site réinitialise favoris, demandes et thème ;
- aucun compte, aucune authentification, aucun envoi réel au propriétaire.

---

## Design et expérience

- Direction artistique **liquid glass / iOS** : surfaces translucides, flou d'arrière-plan, bordures douces, grandes courbes et ombres légères.
- Design system centralisé dans `src/styles.css` avec variables CSS pour les thèmes clair et sombre et utilitaires `.glass`, `.glass-strong`, `.glass-subtle`, `.glass-hover`, `.field`.
- Composants **shadcn/ui** personnalisés (boutons pilule, sheet, onglets, toasts…).
- Typographie : **Inter** pour le texte, police display pour les titres.
- Animations discrètes (apparition, survol, transitions) et respect de `prefers-reduced-motion`.
- Support de `prefers-reduced-transparency` : les surfaces deviennent opaques.
- Mise en page responsive mobile-first, navigation inférieure sur petit écran.

---

## Accessibilité et SEO

- HTML `lang="fr"`, lien d'évitement « Aller au contenu », `main#contenu`.
- Boutons avec `aria-label`, états `aria-pressed` pour les favoris, formulaires reliés à leurs labels.
- Messages d'erreur avec `role="alert"`, navigation clavier et focus visibles.
- Titres et descriptions par page, métadonnées Open Graph / Twitter.
- JSON-LD de type `Apartment` sur les fiches annonces.
- `noindex` sur les pages privées (`/favoris`, `/demandes`).
- `theme-color` adapté aux thèmes clair et sombre.
- Pages 404 et erreur en français.

---

## Stack technique

- **React 19** + **TypeScript**
- **TanStack Start** et **TanStack Router** (routes typées, recherche dans l'URL, head management)
- **Vite**
- **Tailwind CSS v4**
- **shadcn/ui** + **Radix UI**
- **Zod** pour la validation
- **Sonner** pour les notifications
- **Lucide React** pour les icônes
- **Vitest** + Testing Library pour les tests

Le fichier `src/routeTree.gen.ts` est généré automatiquement : ne pas l'éditer à la main.

---

## Structure du projet

```text
src/
├── components/
│   ├── ApplicationForm.tsx   # Formulaire de dossier
│   ├── CostSimulator.tsx     # Simulateur de coût mensuel
│   ├── Field.tsx             # Champ + message d'erreur
│   ├── ListingAssistant.tsx  # Assistant local de la fiche annonce
│   ├── ListingCard.tsx       # Carte annonce + favori
│   ├── MobileNav.tsx         # Navigation mobile fixe
│   ├── NaturalSearch.tsx     # Recherche en langage naturel
│   ├── RequestsDrawer.tsx    # Tiroir « Mes demandes »
│   ├── RequestsList.tsx      # Liste partagée des demandes
│   ├── RoommateMatch.tsx     # Score de compatibilité colocataire
│   ├── SavedSearches.tsx     # Veilles locales et compteur de nouveautés
│   ├── ThemeToggle.tsx       # Bouton clair/sombre
│   ├── VisitForm.tsx         # Formulaire de visite + créneaux
│   └── ui/                   # Composants shadcn/ui
├── lib/
│   ├── cost-simulator.ts     # Calcul du coût réel mensuel
│   ├── favorites-store.ts    # Store favoris (localStorage)
│   ├── forms.ts              # Schémas Zod + todayISO()
│   ├── listing-assistant.ts  # Règles de réponse de l'assistant
│   ├── listings.ts           # Annonces, filtres, tri, helpers
│   ├── natural-search.ts     # Parsing local des requêtes libres
│   ├── requests-store.ts     # Store demandes typées (visites + dossiers)
│   ├── roommate-match.ts     # Scoring pondéré de compatibilité
│   ├── saved-searches-store.ts # Store recherches sauvegardées
│   ├── theme.ts              # Store thème
│   ├── visit-slots.ts        # Génération et disponibilité des créneaux
│   └── utils.ts
├── routes/
│   ├── __root.tsx            # Shell, header, footer, thème, toasts
│   ├── index.tsx             # Accueil + recherche
│   ├── annonces.$id.tsx      # Fiche annonce
│   ├── favoris.tsx           # Favoris
│   └── demandes.tsx          # Demandes
├── test/                     # Tests Vitest
├── routeTree.gen.ts          # Généré automatiquement
└── styles.css                # Design system glass
public/
└── img/                      # Photos des annonces
```

---

## Démarrage

Prérequis : **Node.js** et **npm**.

```sh
npm install
npm run dev
```

L'application démarre en développement avec Vite. Pour tester un build de production :

```sh
npm run build
npm run preview
```

---

## Scripts disponibles

| Commande             | Description                                  |
| -------------------- | -------------------------------------------- |
| `npm run dev`        | Serveur de développement                     |
| `npm run build`      | Build de production (régénère la route tree) |
| `npm run build:dev`  | Build en mode développement                  |
| `npm run preview`    | Prévisualisation du build                    |
| `npm run lint`       | Analyse ESLint                               |
| `npm run format`     | Formatage Prettier                           |
| `npm test`           | Tests Vitest (une passe)                     |
| `npm run test:watch` | Tests en mode watch                          |

Contrôle TypeScript complémentaire :

```sh
npx tsc --noEmit
```

---

## Tests et qualité

- **11 fichiers de tests, 69 tests** :
  - `src/test/listings.test.ts` — filtres et tris ;
  - `src/test/forms.test.ts` — validation des formulaires et dates ;
  - `src/test/requests-store.test.ts` — ajout, suppression et purge des demandes ;
  - `src/test/favorites-store.test.ts` — ajout, retrait, purge et données corrompues ;
  - `src/test/natural-search.test.ts` — parsing des recherches libres ;
  - `src/test/saved-searches-store.test.ts` — sauvegarde, compteur et purge des veilles ;
  - `src/test/visit-slots.test.ts` — génération et disponibilité des créneaux ;
  - `src/test/listing-assistant.test.ts` — règles de réponse de l'assistant ;
  - `src/test/cost-simulator.test.ts` — coût mensuel, ratio et salaire recommandé ;
  - `src/test/roommate-match.test.ts` — score et facteurs de compatibilité ;
  - `src/test/app-routing.test.tsx` — rendu de l'application.
- Environnement **jsdom** avec `matchMedia` mocké dans `src/test/setup.ts`.
- Lint : 0 erreur (7 avertissements `react-refresh/only-export-components` préexistants dans les composants UI).

---

## Limites de la démo

- **Aucun backend** : les demandes ne sont pas réellement envoyées, les favoris et recherches sauvegardées ne sont pas synchronisés entre appareils.
- La recherche naturelle, l'assistant et le score de compatibilité sont des heuristiques locales, pas des modèles d'IA.
- Le compteur de nouvelles annonces compare les annonces actuelles à l'instantané enregistré lors de la sauvegarde de la recherche.
- Les photos sont des visuels de démonstration réutilisés, pas des biens réels.
- La carte utilise un iframe Google Maps et nécessite une connexion réseau.
- Les données disparaissent si le stockage local du navigateur est effacé.
- Le fichier `src/routeTree.gen.ts` est généré : lancer `npm run build` ou `npm run dev` après ajout d'une route.
- Ce projet est connecté à Lovable : éviter de réécrire l'historique Git déjà publié.
