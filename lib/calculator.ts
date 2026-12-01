// Préréglages du calculateur de temps : des valeurs de départ, que le visiteur ajuste à sa réalité.
// Ce ne sont pas des mesures client.

export interface CalcPreset {
  label: string
  /** Nombre de fois par mois */
  perMonth: number
  /** Minutes à chaque fois */
  minutes: number
}

export const CALC_PRESETS: Record<string, CalcPreset[]> = {
  general: [
    { label: "Relances de factures", perMonth: 40, minutes: 6 },
    { label: "Saisie depuis des PDF", perMonth: 80, minutes: 4 },
    { label: "Classement de documents", perMonth: 120, minutes: 2 },
    { label: "Tri des e-mails", perMonth: 300, minutes: 1 },
  ],
  "organismes-de-formation": [
    { label: "Convocations et rappels", perMonth: 40, minutes: 5 },
    { label: "Émargements à relancer", perMonth: 30, minutes: 4 },
    { label: "Questionnaires et relances", perMonth: 40, minutes: 3 },
    { label: "Dossiers OPCO", perMonth: 10, minutes: 20 },
  ],
  "courtiers-assurance": [
    { label: "Relances d'échéances", perMonth: 30, minutes: 8 },
    { label: "Collecte de pièces client", perMonth: 25, minutes: 10 },
    { label: "Tri des e-mails des compagnies", perMonth: 300, minutes: 1 },
    { label: "Envoi d'attestations", perMonth: 20, minutes: 5 },
  ],
  "cabinets-comptables": [
    { label: "Relance des pièces manquantes", perMonth: 60, minutes: 6 },
    { label: "Classement des justificatifs", perMonth: 200, minutes: 1 },
    { label: "Accueil d'un nouveau client", perMonth: 3, minutes: 90 },
    { label: "Suivi facturation électronique", perMonth: 20, minutes: 10 },
  ],
}

export const DEFAULT_HOURLY_COST = 35

/** Heures par an pour une tâche répétée `perMonth` fois par mois, `minutes` à chaque fois. */
export const hoursPerYear = (perMonth: number, minutes: number) => (perMonth * minutes * 12) / 60
