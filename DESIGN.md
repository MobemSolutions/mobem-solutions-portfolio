# Mobem Solutions — Style Reference

> **Warm Precision.** La chaleur d'un univers papier (toile crème, surfaces blanches, filets doux), la netteté d'une
> interface logicielle (typographie géométrique, hiérarchie stricte), et une seule couleur de signature : le bordeaux Mobem.

**Theme:** light only (`forcedTheme="light"`).

## Positioning
- Mobem sells **recovered hours, not software**. Mobem Solutions (founded by Arnaud Clavier, solo, near Nantes) finds the admin tasks wasting a small business's time, automates them on the client's own tools, then measures the hours saved. Copy speaks for the company (« nous », « Mobem Solutions »), never in the founder's first person.
- Signature: « Diagnostiquer avant de prescrire. »
- Priority audience: organismes de formation (mise en avant sur l'accueil, en tête du menu et de /metiers). Puis courtiers en assurance, cabinets d'expertise comptable, et les TPE-PME de 2 à 50 personnes.
- French, vouvoiement, short concrete sentences in the trade's own words.
- Every market figure shows its source. Hours shown on the site are labelled « exemple type ».
- Trust line: « Vos outils restent les vôtres. Hébergé en Europe, chez nous ou chez vous. »
- No jargon (n8n, API, workflow, agent IA) in headlines, buttons or hero. No invented testimonials, client logos or results. No promise of Qualiopi compliance.

## Tokens (`app/globals.css`, préfixe `--mb-`)
| Rôle | Valeur | Tailwind |
|---|---|---|
| Toile de fond | `#f8f7f5` | `bg-cream` |
| Papier (cartes, interfaces) | `#ffffff` | `bg-paper` |
| Fond secondaire | `#f1e9e1` | `bg-sand` |
| Texte principal | `#261b07` | `text-ink` |
| Texte secondaire | `#61594a` | `text-ink-2` |
| Texte discret | `#6b6458` (le `#8f897e` de la charte, foncé pour 4,5:1) | `text-ink-3` |
| Repères décoratifs, icônes | `#8f897e` | `text-ink-4` (jamais pour du texte) |
| Bordure | `#e3dfd5` / survol `#d5d2cd` | `border-line` / `border-line-2` |
| Bordeaux Mobem | `#b91e2b` (survol `#9f1924`) | `text-brand`, `bg-brand` |
| Bordeaux dilué | `#f7e6e4` | `bg-brand-tint` |
| Noir Mobem | `#1c1813` | `bg-night` |

Interdits : bleu, violet, rose, jaune, néons, dégradés décoratifs, glassmorphism, 3D.

## Typographie
- Titres : **Manrope** 700, interlettrage négatif (`font-display`). Textes : **Inter**.
- `type-display` (hero, 38→66 px) · `type-title` (titre des pages métier et formule, 34→54 px) · `type-section` (30→46 px) · `type-h3` (21→26 px) · `type-feature` 18 px · `type-lead` 17→19 px · `type-body` 16 px · `type-meta` 14 px · `type-caption` 13 px · `eyebrow` 14 px en casse normale · `type-data` (petits chiffres, Inter). Pas de police monospace.
- Titres d'une seule couleur, formulés simplement : pas de mots colorés, pas de triades rythmées « à la IA ».

## Formes
- Rayons : 8 px boutons, champs, pastilles (`rounded-sm`) · 12 px cartes (`rounded-md`) · 16 px grands panneaux et démonstrations (`rounded-lg`).
- Ombres : `shadow-sm`, `shadow-md`, `shadow-lg`, toutes chaudes et légères. Une carte n'a normalement qu'une bordure.

## Composants
- Boutons : `btn-primary` (bordeaux, réservation), `btn-secondary` (blanc bordé), `btn-dark`, `btn-light` (sur fond sombre), modificateur `btn-sm`, lien `link-arrow`.
- Surfaces : `card`, `card-link` (cliquable), `panel-sand`, `ui-window` (fenêtre de démonstration).
- `icon-tile`, `icon-control`, `badge`, `status`, `field`.
- Primitives (`components/home/primitives.tsx`) : `Container` (1200 px), `Section` (rythme 72→104 px, fonds cream / paper / sand / night), `SectionHeading`, `Eyebrow` (option `accent` : bordeaux), `FlowLine`, `FaqList`.
- Images : composant `Photo` (`components/ui/photo.tsx`). Photos Unsplash (licence libre) dans `public/images`, étalonnées en tons chauds (saturation réduite, dominante crème). Une photo par métier (`trade.photo`).
- Pas de faux graphiques, schémas ou interfaces simulées : des photos, et plus tard de vraies captures ou démos. Les processus se lisent en texte (`FlowLine` : « Inscription → Convocation → … »).
- `BookingButton` / `BookingModal` / `BookingNotice` : le seul rendez-vous Calendly (`BOOKING_URL`), avec la mention cookies sous chaque bloc de réservation.

## Do / Don't
- Le bordeaux pour l'action principale, les états actifs, les validations et les chiffres clés : jamais en grande surface.
- Alterner les fonds de section (crème, papier, sable) plutôt que tout empiler sur blanc ; varier les compositions (centrée, texte + interface, grilles asymétriques).
- Pas de robots, cerveaux, circuits ni personnages. La seule photo est le portrait noir et blanc du fondateur.
