/** Offre « Sites internet » : seconde activité de Mobem Solutions, présentée sur /sites-internet. Prix nets, TVA non applicable. */

export type WebPlan = {
  slug: string
  name: string
  price: string
  unit: string
  forWho: string
  items: string[]
  tone: "bg-butter" | "bg-peach" | "bg-lavender" | "bg-sky" | "bg-sage"
  featured?: boolean
}

export const WEB_PLANS: WebPlan[] = [
  {
    slug: "page-unique",
    name: "Page unique",
    price: "600 €",
    unit: "à partir de",
    forWho: "Un particulier, un événement, un projet qui démarre.",
    items: ["Une page claire et soignée, sur mesure", "Adaptée au téléphone", "Formulaire de contact", "Mise en ligne et nom de domaine configurés"],
    tone: "bg-butter",
  },
  {
    slug: "vitrine",
    name: "Site vitrine",
    price: "1 200 €",
    unit: "à partir de",
    forWho: "Une entreprise, un artisan, un indépendant qui veut être trouvé.",
    items: ["Jusqu'à 5 pages, design sur mesure", "Rapide et adapté au téléphone", "Référencement de base sur Google", "Formulaire de contact protégé contre le spam"],
    tone: "bg-peach",
  },
  {
    slug: "autonome",
    name: "Site autonome",
    price: "2 400 €",
    unit: "à partir de",
    forWho: "Une structure qui publie souvent : actualités, événements, documents.",
    items: [
      "Espace d'administration simple pour modifier vos pages",
      "Actualités, articles et rubriques à votre main",
      "Formation pour publier en toute autonomie",
      "Comme le site du Club Alpin Français de Chamrousse",
    ],
    tone: "bg-lavender",
    featured: true,
  },
  {
    slug: "relie",
    name: "Site relié",
    price: "3 200 €",
    unit: "à partir de",
    forWho: "Une entreprise qui veut que son site travaille pour elle.",
    items: [
      "Tout le site autonome",
      "Formulaires reliés à vos outils (CRM, tableur, agenda)",
      "Relances, confirmations et newsletter automatiques",
      "Le meilleur des deux métiers de Mobem",
    ],
    tone: "bg-sky",
  },
]

export const WEB_MAINTENANCE = {
  name: "Hébergement et maintenance",
  price: "25 €",
  unit: "par mois, à partir de",
  text: "Hébergement rapide, sauvegardes, mises à jour de sécurité et petites modifications. Sans engagement de durée.",
}

export const WEB_AUDIENCES = [
  { title: "Entreprises", text: "TPE, PME, artisans, commerces et professions libérales.", tone: "bg-peach" },
  { title: "Associations et clubs", text: "Un site que le bureau fait vivre sans dépendre de personne.", tone: "bg-sage" },
  { title: "Organismes de formation", text: "Catalogue, inscriptions et suivi reliés à vos automatisations.", tone: "bg-lavender" },
  { title: "Particuliers", text: "Portfolio, projet personnel, événement, mariage ou association de quartier.", tone: "bg-butter" },
]

export const WEB_STEPS = [
  { title: "On en parle", text: "Un échange gratuit pour comprendre votre projet, votre public et votre budget." },
  { title: "Une proposition claire", text: "Un devis détaillé, avec un prix ferme et un délai, avant de commencer quoi que ce soit." },
  { title: "Design puis développement", text: "Vous validez la maquette, puis le site est construit et testé sur ordinateur et téléphone." },
  { title: "Mise en ligne et prise en main", text: "Le site est publié sur votre nom de domaine, et vous êtes formé pour le faire vivre." },
]

export const WEB_FAQ = [
  {
    question: "Je suis un particulier, est-ce que vous travaillez pour moi ?",
    answer: "Oui. Un portfolio, un site d'événement ou un projet personnel : la formule **Page unique** est faite pour ça, et rien ne vous empêche d'aller plus loin.",
  },
  {
    question: "Pourrai-je modifier mon site moi-même ?",
    answer:
      "Oui, à partir de la formule **Site autonome** : un espace d'administration simple vous permet de modifier les pages, publier des actualités et ajouter des documents, après une prise en main.",
  },
  {
    question: "Combien de temps faut-il pour créer un site ?",
    answer: "Compter en général **2 à 6 semaines** selon la formule et la rapidité des échanges. Le délai est indiqué dans le devis.",
  },
  {
    question: "Le nom de domaine et l'hébergement sont-ils compris ?",
    answer:
      "La mise en ligne et la configuration le sont. Le nom de domaine (environ 10 à 15 € par an) reste à votre nom. L'hébergement et la maintenance sont proposés à partir de 25 € par mois, sans engagement.",
  },
  {
    question: "Le site m'appartient-il ?",
    answer: "Oui. Le nom de domaine, les contenus et le site sont à vous. Si vous changez de prestataire un jour, vous partez avec tout.",
  },
  {
    question: "Pourquoi un site « relié » ?",
    answer:
      "Parce que Mobem automatise aussi les tâches administratives : une demande reçue sur le site peut créer la fiche client, envoyer la confirmation et programmer la relance, **sans copier-coller**.",
  },
]
