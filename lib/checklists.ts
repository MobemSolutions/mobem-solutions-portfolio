// Checklists téléchargeables (PDF dans public/checklists), une par métier.
// Chaque point : la tâche, et le signe qu'elle vaut la peine d'être automatisée.

export interface Checklist {
  trade: "organismes-de-formation" | "courtiers-assurance" | "cabinets-comptables"
  /** Nom du fichier PDF dans public/checklists */
  file: string
  title: string
  subtitle: string
  items: { task: string; sign: string }[]
}

export const CHECKLISTS: Checklist[] = [
  {
    trade: "organismes-de-formation",
    file: "/checklists/10-taches-a-automatiser-organisme-de-formation.pdf",
    title: "10 tâches à automatiser dans un organisme de formation",
    subtitle: "Pour repérer, session après session, ce qui peut partir et se ranger tout seul.",
    items: [
      { task: "Envoyer la convocation et le programme dès l'inscription", sign: "Vous copiez les mêmes informations de session dans chaque e-mail." },
      { task: "Envoyer un rappel la veille de la session", sign: "Des stagiaires appellent pour redemander l'adresse ou le lien de visio." },
      { task: "Collecter et relancer les émargements par demi-journée", sign: "Vous découvrez des signatures manquantes au moment de facturer." },
      { task: "Générer les attestations et certificats de réalisation", sign: "Vous remplissez un modèle Word à la main pour chaque stagiaire." },
      { task: "Envoyer le questionnaire de satisfaction à chaud", sign: "Le taux de réponse varie selon le formateur." },
      { task: "Programmer le questionnaire à froid et ses relances", sign: "Il part en retard, ou pas du tout." },
      { task: "Rassembler les pièces du dossier OPCO", sign: "Un financement est retardé faute d'une pièce." },
      { task: "Ranger chaque preuve Qualiopi dans le dossier de la session", sign: "La préparation de l'audit prend plusieurs jours." },
      { task: "Signaler les avis négatifs et les réclamations", sign: "Un commentaire négatif est lu des semaines plus tard." },
      { task: "Tenir un tableau de suivi des sessions complètes ou incomplètes", sign: "Personne ne sait d'un coup d'œil ce qui manque." },
    ],
  },
  {
    trade: "courtiers-assurance",
    file: "/checklists/10-taches-a-automatiser-cabinet-de-courtage.pdf",
    title: "10 tâches à automatiser dans un cabinet de courtage",
    subtitle: "Pour que les relances partent à temps et que chaque document trouve son dossier.",
    items: [
      { task: "Relancer les clients avant l'échéance de leur contrat", sign: "Vous découvrez une échéance la semaine où elle tombe." },
      { task: "Préparer la revue annuelle des contrats d'entreprise", sign: "La revue se fait quand le client appelle, pas avant." },
      { task: "Demander les pièces d'un dossier de souscription", sign: "Un dossier attend une pièce depuis plus de deux semaines." },
      { task: "Collecter les pièces d'un sinistre", sign: "Les justificatifs arrivent dans plusieurs e-mails différents." },
      { task: "Trier les e-mails des compagnies par client", sign: "Vous ouvrez chaque message pour savoir à quel dossier il se rapporte." },
      { task: "Ranger les attestations et avenants dans le dossier client", sign: "Retrouver une attestation prend plus de deux minutes." },
      { task: "Envoyer les attestations demandées par les clients", sign: "La même demande revient chaque année aux mêmes dates." },
      { task: "Tracer le devoir de conseil (DDA) dans chaque dossier", sign: "La trace du conseil est dispersée dans la messagerie." },
      { task: "Relancer les cotisations impayées", sign: "Les relances dépendent de la mémoire d'une personne." },
      { task: "Tenir un tableau des dossiers incomplets", sign: "Vous ne savez pas combien de dossiers sont bloqués aujourd'hui." },
    ],
  },
  {
    trade: "cabinets-comptables",
    file: "/checklists/10-taches-a-automatiser-cabinet-comptable.pdf",
    title: "10 tâches à automatiser dans un cabinet comptable",
    subtitle: "Pour retirer aux collaborateurs ce qui se demande, se relance et se range.",
    items: [
      { task: "Relancer les pièces manquantes, un message par client", sign: "Un collaborateur passe ses fins de mois à écrire des relances." },
      { task: "Classer les justificatifs reçus par e-mail", sign: "Les pièces jointes restent dans la boîte de réception." },
      { task: "Envoyer la lettre de mission pour signature", sign: "Une mission démarre avant que la lettre soit signée." },
      { task: "Collecter les pièces d'identification (LCB-FT)", sign: "Le dossier d'identification est complété au moment d'un contrôle." },
      { task: "Récupérer les documents de l'exercice précédent", sign: "L'entrée en relation d'un client prend plusieurs semaines." },
      { task: "Préparer la collecte des documents de bilan", sign: "Les mêmes demandes partent chaque année, rédigées à la main." },
      { task: "Suivre le choix de plateforme de facturation électronique", sign: "Vous ne savez pas quels clients sont prêts pour 2027." },
      { task: "Relancer les honoraires impayés", sign: "Les relances partent quand quelqu'un y pense." },
      { task: "Envoyer un récapitulatif des échéances fiscales", sign: "Des clients découvrent une échéance au dernier moment." },
      { task: "Tenir un tableau d'avancement des dossiers", sign: "L'expert-comptable demande où en est chaque dossier." },
    ],
  },
]

export const getChecklist = (trade: string) => CHECKLISTS.find((c) => c.trade === trade)
