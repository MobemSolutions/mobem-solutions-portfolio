// Calculateur de la page d'accueil : deux modes totalement séparés.
// Chaque mode porte tous ses textes, ses tâches, ses valeurs et ses plages : rien n'est partagé entre les deux.
// Les valeurs par défaut sont des hypothèses, que le visiteur ajuste à sa réalité ; ce ne sont pas des mesures client.

export type CalcModeKey = "qualiopi" | "site"

export interface CalcTask {
  /** Libellé dans la liste déroulante */
  label: string
  /** Libellé du curseur de volume, par exemple « Stagiaires par mois » */
  volumeQuestion: string
  /** Unité du volume, pour aria-valuetext */
  volumeUnit: string
  /** Nom de l'unité, au singulier et au pluriel, pour la formule et aria-valuetext */
  noun: [singular: string, plural: string]
  /** Complément de période pour aria-valuetext, par exemple « par mois » */
  per: string
  volume: number
  volumeMin: number
  volumeMax: number
  /** Libellé du curseur de durée */
  minutesQuestion: string
  minutes: number
  minutesMin: number
  minutesMax: number
}

export interface CalcModeConfig {
  key: CalcModeKey
  /** Libellé du sélecteur de mode */
  switchLabel: string
  /** Titre ; le passage entre astérisques est mis en italique bordeaux */
  title: string
  tasks: CalcTask[]
  cost: number
  costMin: number
  costMax: number
  /** Libellé du lien de coût horaire, par exemple « Coût horaire chargé » */
  costName: string
  button: string
  sourcesLabel: string
  /** Avertissement et sources, dans le repli « D'où viennent ces chiffres ? » */
  sources: string[]
}

export const CALC_CONFIG: Record<CalcModeKey, CalcModeConfig> = {
  qualiopi: {
    key: "qualiopi",
    switchLabel: "Organisme de formation",
    title: "Combien vous coûte le suivi *Qualiopi* fait à la main ?",
    tasks: [
      {
        label: "Convocations et rappels",
        volumeQuestion: "Stagiaires par mois",
        volumeUnit: "stagiaires / mois",
        noun: ["stagiaire", "stagiaires"],
        per: "par mois",
        volume: 15,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Minutes par stagiaire",
        minutes: 6,
        minutesMin: 1,
        minutesMax: 30,
      },
      {
        label: "Feuilles d'émargement",
        volumeQuestion: "Demi-journées par mois",
        volumeUnit: "demi-journées / mois",
        noun: ["demi-journée", "demi-journées"],
        per: "par mois",
        volume: 12,
        volumeMin: 1,
        volumeMax: 80,
        minutesQuestion: "Minutes par demi-journée",
        minutes: 10,
        minutesMin: 1,
        minutesMax: 30,
      },
      {
        label: "Questionnaires à chaud",
        volumeQuestion: "Sessions par mois",
        volumeUnit: "sessions / mois",
        noun: ["session", "sessions"],
        per: "par mois",
        volume: 3,
        volumeMin: 1,
        volumeMax: 30,
        minutesQuestion: "Minutes par session",
        minutes: 30,
        minutesMin: 5,
        minutesMax: 90,
      },
      {
        label: "Questionnaires à froid",
        volumeQuestion: "Sessions par mois",
        volumeUnit: "sessions / mois",
        noun: ["session", "sessions"],
        per: "par mois",
        volume: 3,
        volumeMin: 1,
        volumeMax: 30,
        minutesQuestion: "Minutes par session",
        minutes: 40,
        minutesMin: 5,
        minutesMax: 90,
      },
      {
        label: "Attestations et certificats de réalisation",
        volumeQuestion: "Stagiaires par mois",
        volumeUnit: "stagiaires / mois",
        noun: ["stagiaire", "stagiaires"],
        per: "par mois",
        volume: 15,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Minutes par stagiaire",
        minutes: 5,
        minutesMin: 1,
        minutesMax: 20,
      },
      {
        label: "Pièces pour les financeurs (OPCO, CPF)",
        volumeQuestion: "Dossiers par mois",
        volumeUnit: "dossiers / mois",
        noun: ["dossier", "dossiers"],
        per: "par mois",
        volume: 3,
        volumeMin: 1,
        volumeMax: 40,
        minutesQuestion: "Minutes par dossier",
        minutes: 45,
        minutesMin: 10,
        minutesMax: 120,
      },
    ],
    cost: 25,
    costMin: 15,
    costMax: 80,
    costName: "Coût horaire chargé",
    button: "Voir ce qu'on peut automatiser",
    sourcesLabel: "D'où viennent ces chiffres ?",
    sources: [
      "C'est une estimation du temps passé aujourd'hui, avec vos propres chiffres. La part réellement automatisable dépend de vos outils : nous la mesurons avec vous pendant l'échange.",
      "Salaire d'un(e) assistant(e) de formation : 2 000 à 2 500 € brut/mois (CIDJ). Charges patronales : 25 à 42 % du brut (PayFit). Sur environ 1 600 h travaillées par an, cela donne 19 à 27 €/h. Mettez plus si c'est vous, dirigeant, qui vous en occupez.",
      "Les volumes et durées par défaut sont des hypothèses pour un organisme d'environ 200 stagiaires par an. Réglez-les avec vos propres chiffres.",
    ],
  },

  site: {
    key: "site",
    switchLabel: "Site internet",
    title: "Combien de temps passez-vous à *répondre à la place* de votre site ?",
    tasks: [
      {
        label: "Questions répétées",
        volumeQuestion: "Demandes par mois",
        volumeUnit: "demandes / mois",
        noun: ["demande", "demandes"],
        per: "par mois",
        volume: 25,
        volumeMin: 1,
        volumeMax: 150,
        minutesQuestion: "Minutes par demande",
        minutes: 5,
        minutesMin: 1,
        minutesMax: 20,
      },
      {
        label: "Devis et rendez-vous",
        volumeQuestion: "Demandes par mois",
        volumeUnit: "demandes / mois",
        noun: ["demande", "demandes"],
        per: "par mois",
        volume: 10,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Minutes par demande",
        minutes: 15,
        minutesMin: 2,
        minutesMax: 45,
      },
      {
        label: "Infos pratiques à envoyer",
        volumeQuestion: "Envois par mois",
        volumeUnit: "envois / mois",
        noun: ["envoi", "envois"],
        per: "par mois",
        volume: 10,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Minutes par envoi",
        minutes: 8,
        minutesMin: 2,
        minutesMax: 30,
      },
      {
        label: "Documents des clients",
        volumeQuestion: "Dossiers par mois",
        volumeUnit: "dossiers / mois",
        noun: ["dossier", "dossiers"],
        per: "par mois",
        volume: 10,
        volumeMin: 1,
        volumeMax: 100,
        minutesQuestion: "Minutes par dossier",
        minutes: 10,
        minutesMin: 2,
        minutesMax: 30,
      },
      {
        label: "Mises à jour de vos infos",
        volumeQuestion: "Mises à jour par mois",
        volumeUnit: "mises à jour / mois",
        noun: ["mise à jour", "mises à jour"],
        per: "par mois",
        volume: 6,
        volumeMin: 1,
        volumeMax: 40,
        minutesQuestion: "Minutes par mise à jour",
        minutes: 20,
        minutesMin: 5,
        minutesMax: 60,
      },
    ],
    cost: 30,
    costMin: 0,
    costMax: 80,
    costName: "Valeur d'une heure",
    button: "Voir ce que votre site pourrait prendre en charge",
    sourcesLabel: "D'où viennent ces chiffres ?",
    sources: [
      "C'est une estimation du temps passé aujourd'hui. Un site ne supprime pas tous les échanges : il évite surtout les questions répétées et les allers-retours. Nous regardons ensemble ce qui peut basculer en ligne.",
      "Le coût horaire par défaut (30 €/h) est une hypothèse : la valeur d'une heure de votre temps. Modifiez-le.",
      "Les volumes et durées par défaut sont des hypothèses. Réglez-les avec vos propres chiffres.",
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
