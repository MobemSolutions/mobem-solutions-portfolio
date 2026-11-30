import type { Metadata } from "next"
import { Clock, Gauge, KeyRound } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, Eyebrow } from "@/components/home/primitives"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { ContactButton } from "@/components/contact-form"
import { ClosingBand } from "@/components/home/closing-band"
import { Founder } from "@/components/home/sections"
import { MobemMark } from "@/components/ui/mobem-logo"
import { Illustration } from "@/components/ui/photo"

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
            <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="max-w-[860px] animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-both">
              <Eyebrow accent>À propos</Eyebrow>
              <h1 id="apropos-heading" className="type-display mt-5 max-w-[17ch] text-ink text-balance">
                Rendre leurs heures aux petites entreprises.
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
            <Illustration name="rab-1" className="mx-auto w-full max-w-[380px]" sizes="380px" priority />
            </div>
          </Container>

          {/* La devise du studio */}
          <Container className="mt-16 lg:mt-20">
            <div className="relative overflow-hidden rounded-[32px] bg-plum px-6 py-16 text-white sm:px-14 sm:py-20 lg:py-24">
              <MobemMark className="absolute -right-10 -top-10 h-64 w-64 text-white/[0.04] sm:h-80 sm:w-80" />
              <p className="eyebrow relative text-white/55">Notre méthode</p>
              <p className="type-display relative mt-5 max-w-[16ch] text-balance">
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

        <Section tone="cream" aria-labelledby="facon-heading">
          <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Illustration name="rab-2" className="mx-auto w-full max-w-[420px] max-lg:order-2" sizes="420px" />
            <div>
              <SectionHeading id="facon-heading" eyebrow="Notre façon de travailler" title="Un seul interlocuteur, du premier échange à la maintenance" />
              <div className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.7] text-ink-2">
                <p>
                  Mobem Solutions est une petite structure, et c&apos;est voulu. La personne qui vous écoute pendant le premier échange est celle
                  qui construit l&apos;automatisation, la met en service, puis la surveille.
                </p>
                <p>
                  Nous partons toujours de ce que vous faites déjà : vos tableurs, votre messagerie, votre logiciel métier. Pas de nouvel outil
                  à apprendre, pas d&apos;abonnement imposé. Ce que nous livrons tourne chez vous ou dans un espace dédié en Europe, et reste
                  documenté pour que vous gardiez la main.
                </p>
                <p>Nous commençons petit, par une seule tâche, et nous mesurons. Le reste se décide sur des chiffres, pas sur une promesse.</p>
              </div>
            </div>
          </Container>
        </Section>

        <Founder />
        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
