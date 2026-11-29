import type { Metadata } from "next"
import { Clock, Gauge, KeyRound } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, Eyebrow, Accent } from "@/components/home/primitives"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { ContactButton } from "@/components/contact-form"
import { ClosingBand } from "@/components/home/closing-band"
import { Founder, Trust } from "@/components/home/sections"
import { MobemMark } from "@/components/ui/mobem-logo"

export const metadata: Metadata = {
  title: "À propos | Mobem Solutions",
  description:
    "Mobem Solutions automatise les tâches administratives des TPE et PME sur leurs propres outils, et mesure les heures gagnées. Basée près de Nantes.",
  alternates: { canonical: "https://mobem-solutions.com/a-propos" },
  openGraph: {
    title: "À propos — Mobem Solutions",
    description: "Un seul interlocuteur, du premier échange à la maintenance. Des heures récupérées, pas du logiciel.",
    url: "https://mobem-solutions.com/a-propos",
  },
}

const VALUES = [
  {
    Icon: Clock,
    title: "Des heures, pas du logiciel",
    text: "Ce que nous livrons, c'est du temps. Chaque automatisation est jugée sur les heures qu'elle vous rend chaque mois.",
  },
  {
    Icon: KeyRound,
    title: "Vos outils, vos comptes",
    text: "Nous travaillons avec ce que vous utilisez déjà, installé chez vous. Vous gardez la main, même si nous arrêtons de travailler ensemble.",
  },
  {
    Icon: Gauge,
    title: "Des chiffres honnêtes",
    text: "Pas de témoignage inventé, pas de promesse en l'air. Nous mesurons avant, puis après, et vous montrons l'écart.",
  },
]

export default function AProposPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40" aria-labelledby="apropos-heading">
          <Container>
            <div className="max-w-[860px] animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-both">
              <Eyebrow accent>À propos</Eyebrow>
              <h1 id="apropos-heading" className="type-display mt-5 max-w-[17ch] text-ink text-balance">
                Rendre leurs heures aux <Accent>petites entreprises.</Accent>
              </h1>
              <p className="type-lead mt-6 max-w-[58ch] text-ink-2">
                Mobem Solutions repère les tâches administratives qui vous font perdre du temps, les automatise sur vos propres outils,
                puis mesure les heures gagnées.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <BookingButton />
                <ContactButton className="btn-secondary">Nous écrire</ContactButton>
              </div>
              <BookingNotice className="max-w-[56ch]" />
            </div>
          </Container>

          {/* La devise du studio */}
          <Container className="mt-16 lg:mt-20">
            <div className="relative overflow-hidden rounded-lg bg-night px-6 py-16 text-white sm:px-14 sm:py-20 lg:py-24">
              <MobemMark className="absolute -right-10 -top-10 h-64 w-64 text-white/[0.04] sm:h-80 sm:w-80" />
              <p className="eyebrow relative text-white/55">Notre méthode</p>
              <p className="relative mt-5 max-w-[16ch] font-display text-[36px] font-bold leading-[1.05] tracking-[-0.035em] text-balance sm:text-[56px] lg:text-[64px]">
                Diagnostiquer avant de prescrire<span className="text-brand">.</span>
              </p>
            </div>
          </Container>
        </section>

        <Section tone="paper" aria-labelledby="valeurs-heading">
          <Container>
            <SectionHeading id="valeurs-heading" eyebrow="Ce qui nous guide" title="Trois principes, sur chaque mission." />
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {VALUES.map(({ Icon, title, text }, i) => (
                <li key={title} className="card flex flex-col bg-cream/60 p-6 sm:p-8" data-animate="" data-delay={String(i * 100)}>
                  <div className="flex items-center justify-between">
                    <span className="icon-tile" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="type-data text-ink-3">0{i + 1}</span>
                  </div>
                  <h3 className="type-h3 mt-8 text-ink">{title}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-2">{text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Founder />
        <Trust tone="cream" />
        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
