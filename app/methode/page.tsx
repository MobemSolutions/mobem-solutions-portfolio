import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Container, Section, SectionHeading, Eyebrow } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { Illustration } from "@/components/ui/photo"
import { Trust, Faq } from "@/components/home/sections"
import { FAQ, METHOD_STEPS } from "@/lib/automation-content"
import { Rich } from "@/lib/rich"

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

/** Une illustration par étape */
const STEP_ILLUS = ["diagnostiquer-1", "automatiser-1", "mesurer-1", "maintenir-1"]
const STEP_PHOTOS = [
  { src: "/images/diagnostiquer.jpg", alt: "Prise de notes à la main pendant un échange" },
  { src: "/images/automatiser.jpg", alt: "Mains sur le clavier d'un ordinateur portable affichant un tableau" },
  { src: "/images/mesurer.jpg", alt: "Un ordinateur portable affiche un tableau de bord avec des courbes" },
  { src: "/images/maintenir.jpg", alt: "Une personne travaille sur son ordinateur portable, à un bureau en bois" },
]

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
                  Diagnostiquer avant de prescrire.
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
            <Illustration name="diagnostiquer-2" className="mx-auto mt-10 w-full max-w-[420px]" sizes="420px" priority />
          </Container>
        </section>

        {/* Frise détaillée : ce que nous faisons, ce que vous obtenez, une interface par étape */}
        <Section tone="paper" aria-labelledby="etapes-heading">
          <Container>
            <SectionHeading id="etapes-heading" eyebrow="Étape par étape" title="Ce qui se passe, et ce que vous obtenez" />
            <ol className="relative mt-14 flex flex-col">
              <span className="absolute bottom-10 left-[19px] top-10 w-px bg-line" aria-hidden="true" />
              {METHOD_STEPS.map((step, i) => {
                return (
                  <li key={step.num} className="relative grid grid-cols-[40px_1fr] gap-5 pb-10 last:pb-0 sm:gap-8 sm:pb-14" data-animate="">
                    <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-brand bg-paper font-display text-[14px] font-[450] text-brand" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12 max-lg:flex max-lg:flex-col-reverse">
                      <div>
                        <p className="pt-2 text-[14px] font-semibold text-ink-3">Étape {i + 1}</p>
                        <h3 className="type-section mt-2 text-ink">{step.title}</h3>
                        <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.65] text-ink-2"><Rich text={step.text} /></p>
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
                      <Illustration name={STEP_ILLUS[i]} className="w-full max-w-[150px] lg:mx-auto lg:mt-4 lg:max-w-[340px] max-lg:-mt-4" sizes="340px" />
                    </div>
                  </li>
                )
              })}
            </ol>
          </Container>
        </Section>

        <Section tone="cream" aria-labelledby="principes-heading">
          <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <SectionHeading id="principes-heading" eyebrow="Ce que nous ne faisons pas" title="Pas d'automatisation pour le plaisir d'automatiser" />
            <div className="flex flex-col gap-4 text-[16px] leading-[1.7] text-ink-2">
              <p>
                Si une tâche prend dix minutes par mois, nous vous le disons : l&apos;automatiser coûterait plus cher que de continuer à la
                faire à la main. Le diagnostic sert aussi à écarter ce qui ne vaut pas la peine.
              </p>
              <p>
                Nous ne remplaçons pas vos outils et nous ne vous enfermons pas dans un abonnement. Ce qui est installé est documenté, et
                vous pouvez retirer nos accès à tout moment.
              </p>
              <p>
                Nous ne promettons pas de chiffre avant d&apos;avoir mesuré. Les volumes affichés sur ce site sont des exemples types ; les
                vôtres se mesurent chez vous, avant et après.
              </p>
            </div>
          </Container>
        </Section>
        <Trust tone="paper" />
        <Section tone="paper" tight aria-labelledby="methode-tarifs">
          <Container className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="methode-tarifs" className="type-h3 text-ink">Combien ça coûte ?</h2>
              <p className="mt-2 max-w-[60ch] text-[15.5px] text-ink-2">Le premier échange est gratuit, le pilote démarre dès 1 080 €. Toutes les formules sont détaillées sur la page d&apos;accueil.</p>
            </div>
            <Link href="/#tarifs" className="btn-secondary shrink-0">Voir les tarifs</Link>
          </Container>
        </Section>
        <Faq id="methode-faq" title="Avant de se lancer" items={FAQ} />
        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
