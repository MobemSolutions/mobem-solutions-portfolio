// Pages « outils compatibles » : ce que nous automatisons autour de chaque outil, sans promesse d'intégration officielle.
// Les noms et logos de produits sont des marques de leurs éditeurs ; Mobem Solutions n'est ni partenaire ni affiliée.

export interface ToolPage {
  slug: string
  name: string
  /** Courte catégorie, sous le nom */
  kind: string
  metaTitle: string
  description: string
  intro: string
  /** Ce que nous automatisons avec cet outil */
  uses: { title: string; text: string }[]
  /** Exemples par métier (slug du métier → exemple) */
  examples: { trade: "organismes-de-formation" | "courtiers-assurance" | "cabinets-comptables"; text: string }[]
  /** Comment l'automatisation se branche, en clair */
  connection: string
  faq: { question: string; answer: string }[]
  tone: "bg-butter" | "bg-peach" | "bg-lavender" | "bg-sage" | "bg-sky"
  /** Logo de l'outil dans public/tools (SVG ou PNG). Sans logo, un pictogramme neutre s'affiche. */
  logo?: string
}

export const TOOL_PAGES: ToolPage[] = [
  {
    slug: "google-workspace",
    name: "Google Workspace",
    kind: "Gmail, Drive, Sheets, Agenda, Forms",
    metaTitle: "Automatiser Gmail, Google Sheets et Drive pour votre entreprise",
    description:
      "Relances depuis Gmail, tableaux Google Sheets mis à jour, documents rangés dans Drive : les automatisations administratives que nous construisons sur Google Workspace.",
    intro:
      "Gmail, Drive, Sheets et Forms forment souvent le cœur administratif d'une petite entreprise. Ce sont aussi des outils très ouverts à l'automatisation : ==chaque e-mail, chaque ligne de tableau ou chaque fichier déposé peut déclencher la suite==.",
    uses: [
      { title: "Relances depuis Gmail", text: "Les relances partent de votre adresse, avec votre signature, et s'arrêtent dès que la réponse arrive." },
      { title: "Google Sheets comme tableau de bord", text: "Un tableau qui se remplit tout seul : inscriptions, pièces reçues, échéances, avec ce qui manque en évidence." },
      { title: "Classement dans Drive", text: "Les pièces jointes reçues sont renommées selon une règle fixe et déposées dans le bon dossier." },
      { title: "Formulaires Google Forms", text: "Chaque réponse est rattachée au bon dossier et déclenche l'étape suivante." },
    ],
    examples: [
      { trade: "organismes-de-formation", text: "Questionnaires de satisfaction envoyés par Forms, relancés par Gmail et consolidés dans Sheets." },
      { trade: "courtiers-assurance", text: "Les e-mails des compagnies triés dans Gmail et leurs pièces jointes rangées dans Drive, par client." },
      { trade: "cabinets-comptables", text: "Un lien de dépôt Drive par client, et une relance Gmail pour ce qui manque." },
    ],
    connection:
      "L'automatisation se connecte à votre compte Google Workspace avec des autorisations limitées à ce dont elle a besoin. Vos données restent dans votre espace Google ; le moteur d'automatisation est hébergé en Europe, chez nous ou chez vous.",
    faq: [
      { question: "Faut-il un compte Google Workspace payant ?", answer: "Pas nécessairement, mais c'est préférable pour une entreprise : les comptes professionnels offrent plus de contrôle sur les accès et les données." },
      { question: "Peut-on retirer l'accès à tout moment ?", answer: "Oui. L'autorisation se retire depuis la console d'administration Google, et l'automatisation s'arrête." },
    ],
    tone: "bg-sky",
    logo: "/tools/google-workspace.svg",
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    kind: "Outlook, Excel, SharePoint, OneDrive, Forms",
    metaTitle: "Automatiser Outlook, Excel et SharePoint pour votre entreprise",
    description:
      "Relances depuis Outlook, fichiers Excel tenus à jour, documents classés dans SharePoint : les automatisations administratives que nous construisons sur Microsoft 365.",
    intro:
      "Beaucoup de cabinets et d'organismes travaillent dans Outlook et Excel depuis des années. **Il n'est pas question de changer** : l'automatisation se branche sur Microsoft 365 et ==prend en charge ce qui se répète==.",
    uses: [
      { title: "Relances depuis Outlook", text: "Les messages partent de la boîte de la bonne personne, et les réponses lui reviennent comme d'habitude." },
      { title: "Excel tenu à jour", text: "Les informations reçues sont reportées dans vos classeurs, sans copier-coller." },
      { title: "Classement dans SharePoint et OneDrive", text: "Chaque document est renommé et déposé dans le dossier du client ou de la session." },
      { title: "Tri de la boîte de réception", text: "Les messages récurrents sont reconnus, étiquetés et rangés ; ceux qui demandent une action remontent." },
    ],
    examples: [
      { trade: "organismes-de-formation", text: "Convocations envoyées depuis Outlook à partir du classeur Excel des inscrits." },
      { trade: "courtiers-assurance", text: "Les avis d'échéance lus chaque jour dans Excel et les relances envoyées depuis Outlook." },
      { trade: "cabinets-comptables", text: "Les justificatifs reçus par e-mail rangés dans SharePoint, dossier client par dossier client." },
    ],
    connection:
      "L'automatisation se connecte à votre environnement Microsoft 365 avec des autorisations validées par votre administrateur. Vos données restent dans votre espace ; le moteur d'automatisation est hébergé en Europe.",
    faq: [
      { question: "Faut-il l'accord de notre administrateur informatique ?", answer: "Oui, en général : la connexion demande une autorisation dans votre environnement Microsoft. Nous préparons la demande avec lui." },
      { question: "Les fichiers Excel stockés sur un poste local sont-ils utilisables ?", answer: "Il vaut mieux qu'ils soient dans OneDrive ou SharePoint pour que l'automatisation y accède. Nous vous aidons à les déplacer si besoin." },
    ],
    tone: "bg-lavender",
    logo: "/tools/microsoft-365.svg",
  },
  {
    slug: "pennylane",
    name: "Pennylane",
    kind: "Comptabilité et gestion financière",
    metaTitle: "Automatiser les tâches autour de Pennylane : relances, pièces, suivi",
    description:
      "Relance des justificatifs manquants, collecte des pièces, tableaux de suivi : ce que nous automatisons autour de Pennylane pour les cabinets et les entreprises.",
    intro:
      "Pennylane centralise la comptabilité, mais une partie du travail se passe autour : relancer les clients pour les justificatifs, collecter les documents qui n'arrivent pas d'eux-mêmes, suivre l'avancement des dossiers. Pennylane dispose d'une **API publique**, ce qui permet d'automatiser ces tâches proprement.",
    uses: [
      { title: "Relance des justificatifs manquants", text: "Les opérations sans pièce sont lues régulièrement, et chaque client reçoit un seul message clair avec ce qui manque." },
      { title: "Collecte des documents hors flux", text: "Notes de frais, tickets ou factures étrangères arrivent par un lien de dépôt et sont transmis au bon endroit." },
      { title: "Tableaux de suivi des dossiers", text: "Un tableau par collaborateur ou par client montre l'avancement et les retards." },
    ],
    examples: [
      { trade: "cabinets-comptables", text: "Les pièces manquantes lues dans Pennylane chaque semaine et relancées par e-mail, client par client." },
    ],
    connection:
      "L'automatisation utilise l'API de Pennylane avec une clé que vous créez et pouvez révoquer à tout moment. Nous vérifions avec vous, pendant le premier échange, ce que votre abonnement donne accès à faire.",
    faq: [
      { question: "Mobem Solutions est-elle partenaire de Pennylane ?", answer: "Non. Nous utilisons l'API publique de Pennylane pour automatiser les tâches autour de votre comptabilité." },
      { question: "Pouvez-vous modifier des écritures ?", answer: "Nous évitons de toucher aux écritures comptables : l'automatisation lit, relance et dépose des pièces. Les décisions comptables restent les vôtres." },
    ],
    tone: "bg-sage",
    logo: "/tools/pennylane.png",
  },
  {
    slug: "sellsy",
    name: "Sellsy",
    kind: "CRM, devis et facturation",
    metaTitle: "Automatiser les relances et le suivi client autour de Sellsy",
    description:
      "Relances de devis, relances de factures, fiches clients complétées : les automatisations administratives que nous construisons autour de Sellsy.",
    intro:
      "Sellsy réunit les clients, les devis et les factures. Ce qui reste à la main, ce sont souvent les relances et le va-et-vient avec les autres outils : la messagerie, les documents, le tableau de suivi. Sellsy dispose d'une **API**, ce qui permet ==de relier tout cela==.",
    uses: [
      { title: "Relances de devis", text: "Un devis sans réponse déclenche une relance polie au bout de quelques jours, puis une alerte au commercial." },
      { title: "Relances de factures", text: "Les factures échues sont relancées à un rythme défini, et la relance s'arrête au paiement." },
      { title: "Fiches clients complétées", text: "Les informations reçues par formulaire ou par e-mail sont reportées dans la fiche du client." },
    ],
    examples: [
      { trade: "courtiers-assurance", text: "Une fiche client créée dans Sellsy à partir d'un formulaire de demande de devis, avec les pièces rangées." },
      { trade: "cabinets-comptables", text: "Les relances d'honoraires impayés envoyées automatiquement à partir des factures Sellsy." },
    ],
    connection:
      "L'automatisation utilise l'API de Sellsy avec un accès que vous créez et pouvez révoquer. Nous vérifions avec vous ce que votre abonnement permet pendant le premier échange.",
    faq: [
      { question: "Mobem Solutions est-elle partenaire de Sellsy ?", answer: "Non. Nous utilisons l'API de Sellsy pour automatiser les tâches autour de votre gestion commerciale." },
      { question: "Les relances partent-elles depuis Sellsy ou depuis notre messagerie ?", answer: "Au choix. Beaucoup préfèrent la messagerie de la personne qui suit le client, pour que les réponses lui reviennent directement." },
    ],
    tone: "bg-peach",
    logo: "/tools/sellsy.png",
  },
  {
    slug: "notion",
    name: "Notion",
    kind: "Bases de données, wiki, suivi",
    metaTitle: "Automatiser Notion : bases de données et suivi administratif",
    description:
      "Bases Notion alimentées automatiquement, tableaux de suivi, relances déclenchées depuis une base : les automatisations que nous construisons autour de Notion.",
    intro:
      "Notion sert souvent de tableau de bord à une petite équipe : suivi des clients, des sessions, des dossiers. Son API permet de ==l'alimenter automatiquement== et de déclencher des actions à partir de ce qui y change.",
    uses: [
      { title: "Bases alimentées automatiquement", text: "Une inscription, un e-mail reçu ou un formulaire rempli crée ou met à jour la bonne fiche." },
      { title: "Actions déclenchées par un statut", text: "Passer une fiche à « prêt » envoie le document, prévient la bonne personne ou programme une relance." },
      { title: "Récapitulatifs réguliers", text: "Chaque lundi, un message résume ce qui est en retard ou incomplet." },
    ],
    examples: [
      { trade: "organismes-de-formation", text: "Une base Notion des sessions qui montre, pour chacune, les preuves Qualiopi reçues et celles qui manquent." },
      { trade: "courtiers-assurance", text: "Le suivi des dossiers sinistres dans Notion, alimenté par les e-mails des compagnies." },
    ],
    connection:
      "L'automatisation se connecte à votre espace Notion par une intégration que vous autorisez, page par page. Vous pouvez la retirer à tout moment.",
    faq: [
      { question: "Notion peut-il remplacer notre logiciel métier ?", answer: "Ce n'est pas notre propos. Nous partons de vos outils actuels ; Notion est utile comme tableau de suivi s'il est déjà en place chez vous." },
      { question: "L'intégration voit-elle tout notre espace ?", answer: "Non. Une intégration Notion n'accède qu'aux pages que vous partagez explicitement avec elle." },
    ],
    tone: "bg-butter",
    logo: "/tools/notion.svg",
  },
]

export const getToolPage = (slug: string) => TOOL_PAGES.find((t) => t.slug === slug)
