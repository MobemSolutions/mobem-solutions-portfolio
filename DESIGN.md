# Mobem Solutions — Style Reference

> **Bureau cozy.** Toile crème, aplats pastel (beurre, pêche, lavande, sauge, ciel), une grande section aubergine,
> des photos posées dans des cadres colorés, des titres à empattements doux. Le bordeaux reste la couleur de l'action.
> Inspirations : Acuity Scheduling (titres serif, cadres colorés, pastilles d'intégrations), Kitchen.co (avant / après).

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
| Toile de fond | `#fbf7f0` | `bg-cream` |
| Papier | `#ffffff` | `bg-paper` |
| Sable (bandes) | `#f3ebe0` | `bg-sand` |
| Pastels | beurre `#f7e4a6`, pêche `#f6cdb7`, lavande `#ddd6f6`, sauge `#d2e3c8`, ciel `#cfe3f2` | `bg-butter`, `bg-peach`, `bg-lavender`, `bg-sage`, `bg-sky` |
| Aubergine (section sombre) | `#2f1b2c` | `bg-plum` |
| Texte | `#2b211a`, `#5f5348`, `#6b6458` | `text-ink`, `text-ink-2`, `text-ink-3` |
| Bordeaux (boutons, accents) | `#b91e2b` | `bg-brand`, `text-brand` |

Sur un aplat pastel, le texte secondaire est `text-ink/75` (contraste AA).

## Typographie
- Titres : **Fraunces** (axe SOFT, graisse ~420), via `type-display`, `type-title`, `type-section`, `type-h3` et `font-display`.
- Textes, boutons, libellés, questions de FAQ : **Inter**. Pas de police monospace.
- Titres d'une seule couleur, formulés simplement.

## Formes
- Boutons en pilule (`btn-primary` bordeaux, `btn-secondary` blanc bordé).
- Cartes et aplats : rayon 16 px (`rounded-md`) ou 24 px (`rounded-lg`) ; grands blocs (confiance, appel final) : 32 px, inscrits dans la page avec une marge.
- Photos : `FramedPhoto` (photo arrondie posée sur un aplat pastel) ou `Photo`.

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
