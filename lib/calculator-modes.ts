// Calculateur de la page d'accueil : deux modes totalement séparés.
// Chaque mode porte tous ses textes, ses tâches, ses valeurs et ses plages : rien n'est partagé entre les deux.
// Les valeurs par défaut sont des hypothèses, que le visiteur ajuste à sa réalité ; ce ne sont pas des mesures client.

export type CalcModeKey = "qualiopi" | "site"

export interface CalcTask {
  /** Libellé du bouton de tâche */
  label: string
  /** Ligne d'aide affichée sous la liste quand la tâche est choisie */
  help: string
  /** Question du curseur de volume */
  volumeQuestion: string
  /** Libellé court du curseur de volume (mobile) */
  volumeShort: string
  /** Unité affichée à côté du champ de volume */
  volumeUnit: string
  /** Nom de l'unité, au singulier et au pluriel, pour la formule et aria-valuetext */
  noun: [singular: string, plural: string]
  /** Complément de période pour aria-valuetext, par exemple « par mois » */
  per: string
  volume: number
  volumeMin: number
  volumeMax: number
  /** Question du curseur de durée */
  minutesQuestion: string
  minutesShort: string
  minutes: number
  minutesMin: number
  minutesMax: number
}

export interface CalcSource {
  text: string
}

export interface CalcModeConfig {
  key: CalcModeKey
  /** Libellé du sélecteur de mode */
  switchLabel: string
  /** Libellé court du sélecteur, sur mobile */
  switchShort: string
  eyebrow: string
  title: string
  subtitle: string
  tasksLegend: string
  tasks: CalcTask[]
  cost: number
  costMin: number
  costMax: number
  costLabel: string
  costShort: string
  costHelp: string
  /** Case « bénévole » (mode site uniquement) */
  volunteer?: { label: string; help: string }
  resultLabel: string
  /** Phrase sous le chiffre, avec jours et euros. */
  resultLine: (days: string, euros: string) => string
  /** Phrase sous le chiffre, sans euros (bénévole). */
  resultLineNoCost: (days: string) => string
  warning: string
  button: string
  sourcesLabel: string
  sources: CalcSource[]
}

export const CALC_CONFIG: Record<CalcModeKey, CalcModeConfig> = {
  qualiopi: {
    key: "qualiopi",
    switchLabel: "Organisme de formation (Qualiopi)",
    switchShort: "Organisme de formation",
    eyebrow: "Calculateur Qualiopi",
    title: "Combien vous coûte le suivi Qualiopi fait à la main ?",
    subtitle: "Choisissez une tâche, ajustez à votre volume : vous voyez le temps qu'elle vous prend chaque année.",
    tasksLegend: "La tâche Qualiopi",
    tasks: [
      {
        label: "Convocations et rappels",
        help: "Programme, lieu, horaires, rappel la veille",
        volumeQuestion: "Combien de stagiaires par mois ?",
        volumeShort: "Stagiaires par mois",
        volumeUnit: "stagiaires / mois",
        noun: ["stagiaire", "stagiaires"],
        per: "par mois",
        volume: 15,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Combien de minutes par stagiaire ?",
        minutesShort: "Minutes par stagiaire",
        minutes: 6,
        minutesMin: 1,
        minutesMax: 30,
      },
      {
        label: "Feuilles d'émargement",
        help: "Récupérer, vérifier, scanner, classer",
        volumeQuestion: "Combien de demi-journées par mois ?",
        volumeShort: "Demi-journées par mois",
        volumeUnit: "demi-journées / mois",
        noun: ["demi-journée", "demi-journées"],
        per: "par mois",
        volume: 12,
        volumeMin: 1,
        volumeMax: 80,
        minutesQuestion: "Combien de minutes par demi-journée ?",
        minutesShort: "Minutes par demi-journée",
        minutes: 10,
        minutesMin: 1,
        minutesMax: 30,
      },
      {
        label: "Questionnaires à chaud",
        help: "Envoyer, relancer, compiler les réponses",
        volumeQuestion: "Combien de sessions par mois ?",
        volumeShort: "Sessions par mois",
        volumeUnit: "sessions / mois",
        noun: ["session", "sessions"],
        per: "par mois",
        volume: 3,
        volumeMin: 1,
        volumeMax: 30,
        minutesQuestion: "Combien de minutes par session ?",
        minutesShort: "Minutes par session",
        minutes: 30,
        minutesMin: 5,
        minutesMax: 90,
      },
      {
        label: "Questionnaires à froid",
        help: "Relancer 1 à 3 mois après, compiler",
        volumeQuestion: "Combien de sessions par mois ?",
        volumeShort: "Sessions par mois",
        volumeUnit: "sessions / mois",
        noun: ["session", "sessions"],
        per: "par mois",
        volume: 3,
        volumeMin: 1,
        volumeMax: 30,
        minutesQuestion: "Combien de minutes par session ?",
        minutesShort: "Minutes par session",
        minutes: 40,
        minutesMin: 5,
        minutesMax: 90,
      },
      {
        label: "Attestations et certificats de réalisation",
        help: "Générer, vérifier, envoyer",
        volumeQuestion: "Combien de stagiaires par mois ?",
        volumeShort: "Stagiaires par mois",
        volumeUnit: "stagiaires / mois",
        noun: ["stagiaire", "stagiaires"],
        per: "par mois",
        volume: 15,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Combien de minutes par stagiaire ?",
        minutesShort: "Minutes par stagiaire",
        minutes: 5,
        minutesMin: 1,
        minutesMax: 20,
      },
      {
        label: "Pièces pour les financeurs (OPCO, CPF)",
        help: "Rassembler et transmettre les justificatifs",
        volumeQuestion: "Combien de dossiers par mois ?",
        volumeShort: "Dossiers par mois",
        volumeUnit: "dossiers / mois",
        noun: ["dossier", "dossiers"],
        per: "par mois",
        volume: 3,
        volumeMin: 1,
        volumeMax: 40,
        minutesQuestion: "Combien de minutes par dossier ?",
        minutesShort: "Minutes par dossier",
        minutes: 45,
        minutesMin: 10,
        minutesMax: 120,
      },
    ],
    cost: 25,
    costMin: 15,
    costMax: 80,
    costLabel: "Coût horaire chargé de la personne qui s'en occupe",
    costShort: "Coût horaire chargé",
    costHelp: "Assistant(e) de formation : environ 19 à 27 €/h chargé. Mettez plus si c'est vous, dirigeant, qui vous en occupez.",
    resultLabel: "Temps passé chaque année sur cette tâche Qualiopi",
    resultLine: (days, euros) => `soit environ ${days} de travail et ≈ ${euros} par an.`,
    resultLineNoCost: (days) => `soit environ ${days} de travail par an.`,
    warning:
      "C'est une estimation du temps passé aujourd'hui, avec vos propres chiffres. La part réellement automatisable dépend de vos outils : nous la mesurons avec vous pendant l'échange.",
    button: "Voir ce qu'on peut automatiser",
    sourcesLabel: "D'où viennent ces chiffres ?",
    sources: [
      {
        text: "Salaire d'un(e) assistant(e) de formation : 2 000 à 2 500 € brut/mois (CIDJ). Charges patronales : 25 à 42 % du brut (PayFit). Sur environ 1 600 h travaillées par an, cela donne 19 à 27 €/h.",
      },
      {
        text: "Les volumes et durées par défaut sont des hypothèses pour un organisme d'environ 200 stagiaires par an. Réglez-les avec vos propres chiffres.",
      },
    ],
  },

  site: {
    key: "site",
    switchLabel: "Club, association, indépendant (site internet)",
    switchShort: "Club, asso, indépendant",
    eyebrow: "Calculateur site internet",
    title: "Combien de temps passez-vous à répondre à la place de votre site ?",
    subtitle: "Choisissez une tâche qu'un site clair pourrait prendre en charge, et ajustez à votre réalité.",
    tasksLegend: "La tâche que votre site pourrait prendre",
    tasks: [
      {
        label: "Répondre aux mêmes questions",
        help: "Tarifs, dates, niveau requis, matériel, lieu",
        volumeQuestion: "Combien de demandes par mois ?",
        volumeShort: "Demandes par mois",
        volumeUnit: "demandes / mois",
        noun: ["demande", "demandes"],
        per: "par mois",
        volume: 25,
        volumeMin: 1,
        volumeMax: 150,
        minutesQuestion: "Combien de minutes par demande ?",
        minutesShort: "Minutes par demande",
        minutes: 5,
        minutesMin: 1,
        minutesMax: 20,
      },
      {
        label: "Prendre les inscriptions à la main",
        help: "Noter, confirmer, relancer l'acompte",
        volumeQuestion: "Combien d'inscriptions par mois ?",
        volumeShort: "Inscriptions par mois",
        volumeUnit: "inscriptions / mois",
        noun: ["inscription", "inscriptions"],
        per: "par mois",
        volume: 10,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Combien de minutes par inscription ?",
        minutesShort: "Minutes par inscription",
        minutes: 15,
        minutesMin: 2,
        minutesMax: 45,
      },
      {
        label: "Gérer les adhésions et les pièces",
        help: "Certificat médical, licence, autorisation parentale",
        volumeQuestion: "Combien de dossiers par mois, en moyenne sur l'année ?",
        volumeShort: "Dossiers par mois (moyenne)",
        volumeUnit: "dossiers / mois",
        noun: ["dossier", "dossiers"],
        per: "par mois en moyenne sur l'année",
        volume: 10,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Combien de minutes par dossier ?",
        minutesShort: "Minutes par dossier",
        minutes: 10,
        minutesMin: 2,
        minutesMax: 30,
      },
      {
        label: "Envoyer les infos pratiques",
        help: "Point de rendez-vous, liste de matériel, horaires",
        volumeQuestion: "Combien d'envois par mois ?",
        volumeShort: "Envois par mois",
        volumeUnit: "envois / mois",
        noun: ["envoi", "envois"],
        per: "par mois",
        volume: 10,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Combien de minutes par envoi ?",
        minutesShort: "Minutes par envoi",
        minutes: 8,
        minutesMin: 2,
        minutesMax: 30,
      },
      {
        label: "Diffuser le planning et les changements",
        help: "Sorties, annulations, nouvelles dates, sur plusieurs canaux",
        volumeQuestion: "Combien de mises à jour par mois ?",
        volumeShort: "Mises à jour par mois",
        volumeUnit: "mises à jour / mois",
        noun: ["mise à jour", "mises à jour"],
        per: "par mois",
        volume: 6,
        volumeMin: 1,
        volumeMax: 40,
        minutesQuestion: "Combien de minutes par mise à jour ?",
        minutesShort: "Minutes par mise à jour",
        minutes: 20,
        minutesMin: 5,
        minutesMax: 60,
      },
    ],
    cost: 30,
    costMin: 0,
    costMax: 80,
    costLabel: "Valeur d'une heure de votre temps",
    costShort: "Valeur d'une heure",
    costHelp: "Pour un indépendant : ce que vous rapporte une heure sur le terrain.",
    volunteer: {
      label: "Je suis bénévole",
      help: "Le temps bénévole n'a pas de prix, mais il n'est pas illimité.",
    },
    resultLabel: "Temps passé chaque année à répondre à la place de votre site",
    resultLine: (days, euros) => `soit environ ${days} de travail, l'équivalent de ≈ ${euros} par an.`,
    resultLineNoCost: (days) => `soit environ ${days} de votre temps chaque année.`,
    warning:
      "C'est une estimation du temps passé aujourd'hui. Un site ne supprime pas tous les échanges : il évite surtout les questions répétées et les allers-retours. Nous regardons ensemble ce qui peut basculer en ligne.",
    button: "Voir ce que votre site pourrait prendre en charge",
    sourcesLabel: "D'où viennent ces chiffres ?",
    sources: [
      {
        text: "Le coût horaire par défaut est une hypothèse. Pour un indépendant, c'est la valeur d'une heure non passée sur le terrain. Pour un bénévole, cochez la case pour ne voir que le temps.",
      },
      {
        text: "La lourdeur administrative est citée par 62 % des bénévoles du sport comme un frein à leur engagement (étude CNOSF).",
      },
      {
        text: "Les volumes et durées par défaut sont des hypothèses. Réglez-les avec vos propres chiffres.",
      },
    ],
  },
}

export const CALC_MODES: CalcModeKey[] = ["qualiopi", "site"]
export const DEFAULT_CALC_MODE: CalcModeKey = "qualiopi"

/** Heures par an : volume par mois × minutes ÷ 60 × 12. */
export const calcHoursPerYear = (volume: number, minutes: number) => (volume * minutes * 12) / 60
/** Jours de travail de 7 h, arrondis à l'entier. */
export const calcWorkDays = (hours: number) => Math.round(hours / 7)
/** Coût par an, arrondi à la centaine. */
export const calcYearlyCost = (hours: number, hourly: number) => Math.round((hours * hourly) / 100) * 100
