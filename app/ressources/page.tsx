import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, Eyebrow, SCROLL_ROW, SCROLL_ITEM, SwipeHint } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { ArticleCard } from "@/components/resources/article-card"
import { ChecklistOffer } from "@/components/checklist/checklist-offer"
import { TRADES } from "@/lib/automation-content"
import { articlesForTrade } from "@/lib/articles"
import { TOOL_PAGES } from "@/lib/tools-content"
import { cn } from "@/lib/utils"

const URL = "https://mobem-solutions.com/ressources"

export const metadata: Metadata = {
  title: "Ressources : automatiser les tâches administratives, métier par métier | Mobem Solutions",
  description:
    "Guides pratiques pour automatiser les tâches administratives : preuves Qualiopi, relances d'échéances de courtage, relance des pièces manquantes en cabinet comptable.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Ressources | Mobem Solutions",
    description: "Guides pratiques pour automatiser les tâches administratives, métier par métier.",
    url: URL,
  },
}

export default function RessourcesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-6 pt-28 sm:pt-36 lg:pt-40" aria-labelledby="ressources-heading">
          <Container>
            <SectionHeading
              as="h1"
              id="ressources-heading"
              eyebrow="Ressources"
              title="Automatiser l'administratif, concrètement"
              text="Des guides courts, écrits pour un métier précis : ce qui se répète, ce qu'on peut confier à une automatisation, et ce qui doit rester entre vos mains."
            />
            <nav aria-label="Métiers" className="mt-8 flex flex-wrap gap-2">
              {TRADES.map((t) => (
                <a key={t.slug} href={`#${t.slug}`} className="rounded-full bg-paper px-4 py-2 text-[14px] font-semibold text-ink ring-1 ring-ink/10 transition-colors hover:bg-butter">
                  {t.navLabel}
                </a>
              ))}
            </nav>
          </Container>
        </section>

        {TRADES.map((trade, i) => {
          const articles = articlesForTrade(trade.slug)
          if (!articles.length) return null
          return (
            <Section key={trade.slug} id={trade.slug} tone={i % 2 ? "paper" : "cream"} tight className="scroll-mt-20" aria-labelledby={`${trade.slug}-heading`}>
              <Container>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Eyebrow accent={trade.priority}>{trade.audience}</Eyebrow>
                    <h2 id={`${trade.slug}-heading`} className="type-section mt-3 text-ink">
                      {trade.navLabel}
                    </h2>
                  </div>
                  <Link href={trade.href} className="link-arrow inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-brand">
                    Ce que nous automatisons
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <div className={cn("mt-8 md:grid md:grid-cols-3 md:gap-4", SCROLL_ROW)}>
                  {articles.map((a) => (
                    <ArticleCard key={a.slug} article={a} className={SCROLL_ITEM} />
                  ))}
                </div>
                <SwipeHint />
              </Container>
            </Section>
          )
        })}

        <Section tone="cream" tight aria-label="Checklist à télécharger">
          <Container>
            <ChecklistOffer />
          </Container>
        </Section>

        <Section tone="sand" tight aria-labelledby="outils-guides-heading">
          <Container>
            <h2 id="outils-guides-heading" className="type-h3 text-ink">
              Par outil
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {TOOL_PAGES.map((t) => (
                <li key={t.slug}>
                  <Link href={`/outils/${t.slug}`} className={cn("inline-flex rounded-full px-5 py-3 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5", t.tone)}>
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
