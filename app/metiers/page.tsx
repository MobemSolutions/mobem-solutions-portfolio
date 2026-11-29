import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, Eyebrow, FlowLine } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { FramedPhoto } from "@/components/ui/photo"
import { BeforeAfterFigure } from "@/components/home/trade-cards"
import { TRADES } from "@/lib/automation-content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Automatisation par métier : formation, courtage, comptabilité | Mobem Solutions",
  description:
    "Organismes de formation, courtiers en assurance, cabinets comptables : les tâches administratives que nous automatisons pour chaque métier.",
  alternates: { canonical: "https://mobem-solutions.com/metiers" },
  openGraph: {
    title: "Automatisation par métier | Mobem Solutions",
    description: "Les tâches administratives que nous automatisons pour chaque métier, sur vos propres outils.",
    url: "https://mobem-solutions.com/metiers",
  },
}

export default function MetiersPage() {
  const trades = [...TRADES].sort((a, b) => Number(!!b.priority) - Number(!!a.priority))
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-12 pt-28 sm:pt-36 lg:pt-40" aria-labelledby="metiers-heading">
          <Container>
            <SectionHeading
              as="h1"
              id="metiers-heading"
              eyebrow="Métiers"
              title="Vos tâches, dans les mots de votre métier"
              text="Nous avons choisi trois métiers où les mêmes tâches administratives reviennent chaque semaine. Et pour toutes les TPE et PME de 2 à 50 personnes, le premier échange fonctionne de la même façon."
            />
          </Container>
        </section>

        <Section tone="cream" className="!pt-4" aria-label="Métiers prioritaires">
          <Container className="flex flex-col gap-4">
            {trades.map((trade, i) => (
              <article
                key={trade.slug}
                className="card grid grid-cols-1 gap-10 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10 [&>*]:min-w-0"
                data-animate=""
              >
                <div className={cn("flex flex-col", i % 2 === 1 && "lg:order-2")}>
                  <Eyebrow accent={trade.priority}>{trade.audience}</Eyebrow>
                  <h2 className="type-section mt-4 max-w-[18ch] text-ink text-balance">{trade.headline}</h2>
                  <FlowLine steps={trade.flow.map((n) => n.label)} className="mt-4" />
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {trade.tasks.map((t) => (
                      <li key={t.title} className="flex items-start gap-2.5 text-[15px] font-medium text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                        {t.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 border-t border-line pt-6">
                    <BeforeAfterFigure trade={trade} />
                  </div>
                  <Link href={trade.href} className="btn-secondary mt-8 self-start max-sm:w-full">
                    Voir les automatisations
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <FramedPhoto
                  tone={(["butter", "lavender", "peach"] as const)[i % 3]}
                  src={trade.photo.src}
                  alt={trade.photo.alt}
                  ratio="aspect-[4/3]"
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className={cn("self-center", i % 2 === 1 && "lg:order-1")}
                />
              </article>
            ))}

            <div className="mt-4 flex flex-col gap-5 rounded-md border border-dashed border-line-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 className="type-h3 text-ink">TPE et PME de 2 à 50 personnes</h2>
                <p className="mt-2 max-w-[62ch] text-[15.5px] leading-[1.65] text-ink-2">
                  Relances de factures, devis à suivre, mails à trier, documents à classer : votre métier n&apos;est pas listé, la méthode est la même.
                </p>
              </div>
              <Link href="/#echange" className="btn-secondary shrink-0 max-sm:w-full max-sm:whitespace-normal">
                Voir si c&apos;est automatisable chez moi
              </Link>
            </div>
          </Container>
        </Section>

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
