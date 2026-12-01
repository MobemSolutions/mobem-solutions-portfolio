"use client"

import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { BookingModal, BookingNotice } from "@/components/booking-button"
import { Container, Eyebrow } from "@/components/home/primitives"
import { TRUST_LINE } from "@/lib/automation-content"

/** Appel à l'action final : l'e-mail saisi pré-remplit l'agenda de l'échange de 20 minutes. */
export function ClosingBand() {
  const [email, setEmail] = useState("")
  const [open, setOpen] = useState(false)

  return (
    <section id="echange" className="bg-cream px-3 pb-6 pt-6 sm:px-5 lg:pb-10" aria-labelledby="echange-heading">
      <div className="mx-auto max-w-[1360px] rounded-[32px] bg-butter py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow className="text-ink/70">Échange gratuit · 20 minutes</Eyebrow>
            <h2 id="echange-heading" className="type-display mt-4 max-w-[14ch] text-ink text-balance">
              Combien d&apos;heures pourriez-vous récupérer ?
            </h2>
            <p className="type-lead mt-5 max-w-[46ch] text-ink/75">
              Vos tâches répétitives passées en revue, et une première estimation en 20 minutes. Sans engagement.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                setOpen(true)
              }}
            >
              <label htmlFor="echange-email" className="text-[14px] font-semibold text-ink">
                Votre adresse e-mail professionnelle
              </label>
              <input
                id="echange-email"
                type="email"
                autoComplete="email"
                placeholder="vous@entreprise.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field border-transparent"
              />
              <button type="submit" className="btn-primary w-full">
                Réserver un échange de 20 min
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-5 flex items-start gap-2.5 text-[14px] leading-[1.55] text-ink/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
              {TRUST_LINE}
            </p>
            <BookingNotice className="text-ink/75" />
          </div>
        </div>
      </Container>
      </div>
      <BookingModal open={open} onClose={() => setOpen(false)} email={email || undefined} source="Bloc final (e-mail)" />
    </section>
  )
}
