import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, Eyebrow, Accent } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { FlowDiagram } from "@/components/automation/flow-demo"
import { STEP_VISUALS } from "@/components/automation/step-visuals"
import { Trust, Pricing, Faq } from "@/components/home/sections"
import { FAQ, METHOD_FLOW, METHOD_STEPS } from "@/lib/automation-content"

export const metadata: Metadata = {
  title: "Méthode — Diagnostiquer avant de prescrire | Mobem Solutions",
  description:
    "Diagnostiquer, automatiser, mesurer, maintenir : la méthode Mobem pour récupérer des heures sur vos tâches administratives, sur vos propres outils.",
  alternates: { canonical: "https://mobem-solutions.com/methode" },
  openGraph: {
    title: "Méthode — Diagnostiquer avant de prescrire | Mobem Solutions",
    description: "Diagnostiquer · Automatiser · Mesurer · Maintenir.",
    url: "https://mobem-solutions.com/methode",
  },
}

const DETAILS = [
  {
    what: "Un échange de 20 minutes, en visio.",
    out: "Une démo de l'automatisation adaptée à votre métier, vos tâches répétitives passées en revue, et une première estimation du temps récupérable.",
  },
  {
    what: "La mise en service, reliée à vos outils actuels, hébergée chez nous ou chez vous.",
    out: "Une automatisation testée avec vous, documentée, et une équipe qui sait s'en servir.",
  },
  {
    what: "Une comparaison du temps passé avant et après.",
    out: "Un chiffre en heures par mois, et la liste des oublis évités.",
  },
  {
    what: "Une surveillance continue et des ajustements quand vos outils évoluent.",
    out: "Une alerte immédiate si une automatisation échoue, et une correction rapide.",
  },
]

export default function MethodePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-16 pt-28 sm:pt-36 lg:pb-20 lg:pt-40" aria-labelledby="methode-page-heading">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
              <div className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-both">
                <Eyebrow accent>La méthode</Eyebrow>
                <h1 id="methode-page-heading" className="type-display mt-5 max-w-[14ch] text-ink text-balance">
                  Diagnostiquer <Accent>avant de prescrire.</Accent>
                </h1>
              </div>
              <div>
                <p className="type-lead text-ink-2">
                  Mobem Solutions ne vous vend pas un logiciel. Nous regardons comment vous travaillez, automatisons ce qui vaut la
                  peine de l&apos;être, puis mesurons les heures que vous récupérez.
                </p>
                <div className="mt-8">
                  <BookingButton>
                    Réserver un échange de 20 min
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </BookingButton>
                </div>
                <BookingNotice className="max-w-[56ch]" />
              </div>
            </div>
            <div className="card mt-14 px-5 py-10 sm:px-12 sm:py-12">
              <FlowDiagram nodes={METHOD_FLOW} className="mx-auto max-w-[760px]" />
            </div>
          </Container>
        </section>

        {/* Frise détaillée : ce que nous faisons, ce que vous obtenez, une interface par étape */}
        <Section tone="paper" aria-labelledby="etapes-heading">
          <Container>
            <SectionHeading id="etapes-heading" eyebrow="Étape par étape" title="Ce qui se passe, et ce que vous obtenez" />
            <ol className="relative mt-14 flex flex-col">
              <span className="absolute bottom-10 left-[19px] top-10 w-px bg-line" aria-hidden="true" />
              {METHOD_STEPS.map((step, i) => {
                const Visual = STEP_VISUALS[i]
                return (
                  <li key={step.num} className="relative grid grid-cols-[40px_1fr] gap-5 pb-14 last:pb-0 sm:gap-8" data-animate="">
                    <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-brand bg-paper font-display text-[14px] font-bold text-brand" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
                      <div>
                        <p className="type-data pt-2.5 text-ink-3">Étape {step.num}</p>
                        <h3 className="type-section mt-2 text-ink">{step.title}</h3>
                        <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.65] text-ink-2">{step.text}</p>
                        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                          <div className="border-t border-line pt-4">
                            <dt className="eyebrow text-ink-3">Ce qu&apos;on fait</dt>
                            <dd className="mt-2 text-[15.5px] leading-[1.6] text-ink">{DETAILS[i].what}</dd>
                          </div>
                          <div className="border-t-2 border-brand pt-4">
                            <dt className="eyebrow text-brand">Ce que vous obtenez</dt>
                            <dd className="mt-2 text-[15.5px] leading-[1.6] text-ink">{DETAILS[i].out}</dd>
                          </div>
                        </dl>
                      </div>
                      <div className="lg:pt-10">
                        <Visual />
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
            <p className="type-caption mt-10 text-ink-3 sm:pl-[72px]">Interfaces illustratives, données fictives.</p>
          </Container>
        </Section>

        <Trust tone="cream" />
        <Pricing tone="paper" />
        <Faq id="methode-faq" title="Avant de se lancer" items={FAQ} />
        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
