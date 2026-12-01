"use client"

import { track } from "@vercel/analytics"

/**
 * Événements de conversion envoyés à Vercel Analytics (onglet « Events »).
 * Chaque événement porte la page d'origine et le bouton cliqué, pour savoir ce qui convertit.
 */
export type ConversionEvent = "Réservation ouverte" | "Rendez-vous réservé" | "Contact ouvert" | "Message envoyé" | "Checklist demandée"

export function trackConversion(event: ConversionEvent, data: { source?: string } = {}) {
  try {
    track(event, { page: window.location.pathname, source: (data.source ?? "").slice(0, 80) || "non précisé" })
  } catch {
    // Le suivi ne doit jamais bloquer la prise de rendez-vous
  }
}

/** Libellé lisible d'un bouton, pour l'attribut `source` (texte visible, sans espaces superflus). */
export function labelOf(el: HTMLElement | null) {
  return el?.innerText.replace(/\s+/g, " ").trim() ?? ""
}
