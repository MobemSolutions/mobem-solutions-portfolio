import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, FaqList, Eyebrow, SCROLL_ROW, SCROLL_ITEM, SwipeHint } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { ArticleCard } from "@/components/resources/article-card"
import { ToolMark } from "@/components/resources/tool-mark"
import { getTrade, TRUST_LINE } from "@/lib/automation-content"
import { articlesForTool } from "@/lib/articles"
import { TOOL_PAGES, getToolPage } from "@/lib/tools-content"
import { cn } from "@/lib/utils"
import { Rich, plain } from "@/lib/rich"

const BASE = "https://mobem-solutions.com"

export function generateStaticParams() {
  return TOOL_PAGES.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getToolPage((await params).slug)
  if (!t) return {}
  const url = `${BASE}/outils/${t.slug}`
  return {
    title: `${t.metaTitle} | Mobem Solutions`,
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title: t.metaTitle, description: t.description, url },
  }
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getToolPage((await params).slug)
  if (!t) notFound()
  const articles = articlesForTool(t.slug).slice(0, 3)
  const others = TOOL_PAGES.filter((o) => o.slug !== t.slug)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: BASE },
          { "@type": "ListItem", position: 2, name: "Outils compatibles", item: `${BASE}/outils` },
          { "@type": "ListItem", position: 3, name: t.name, item: `${BASE}/outils/${t.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plain(f.answer) } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-14 pt-28 sm:pt-36 lg:pb-20 lg:pt-40" aria-labelledby="tool-heading">
          <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 [&>*]:min-w-0">
            <div>
              <nav aria-label="Fil d'Ariane" className="type-meta text-ink-3">
                <Link href="/outils" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Outils compatibles
                </Link>
              </nav>
              <Eyebrow accent className="mt-8">
                {t.name}
              </Eyebrow>
              <h1 id="tool-heading" className="type-title mt-4 max-w-[20ch] text-ink text-balance">
                Automatiser vos tâches administratives avec {t.name}
              </h1>
              <p className="type-lead mt-6 max-w-[58ch] text-ink-2"><Rich text={t.intro} /></p>
              <div className="mt-8 max-w-[440px]">
                <BookingButton>
                  Réserver un échange de 20 min
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BookingButton>
                <BookingNotice />
              </div>
            </div>
            <div className={cn("rounded-lg p-6 sm:p-8", t.tone)}>
              <ToolMark tool={t} size="lg" />
              <p className="mt-6 text-[13px] font-semibold text-ink/65">{t.kind}</p>
              <p className="mt-2 font-display text-[34px] font-[450] leading-none text-ink">{t.name}</p>
              <p className="mt-5 border-t border-ink/10 pt-5 text-[15px] leading-[1.6] text-ink/80">{TRUST_LINE}</p>
            </div>
          </Container>
        </section>

        <Section tone="paper" aria-labelledby="usages-heading">
          <Container>
            <SectionHeading id="usages-heading" eyebrow="Ce que nous automatisons" title={`Avec ${t.name}, au quotidien`} />
            <ul className={cn("mt-8 md:mt-12 md:grid md:grid-cols-2 md:gap-4", SCROLL_ROW)}>
              {t.uses.map((u, i) => (
                <li key={u.title} className={cn("rounded-lg p-6 sm:p-8", ["bg-butter", "bg-lavender", "bg-sage", "bg-peach"][i % 4], SCROLL_ITEM)}>
                  <h3 className="type-h3 text-ink">{u.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-ink/80"><Rich text={u.text} /></p>
                </li>
              ))}
            </ul>
            <SwipeHint />
          </Container>
        </Section>

        <Section tone="cream" aria-labelledby="exemples-outil-heading">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="exemples-outil-heading" className="type-section text-ink">
                Exemples par métier
              </h2>
              <ul className="mt-8 flex flex-col">
                {t.examples.map((ex) => {
                  const trade = getTrade(ex.trade)!
                  return (
                    <li key={ex.trade} className="border-t border-ink/10 py-5 first:border-t-0 first:pt-0">
                      <Link href={trade.href} className="text-[14px] font-semibold text-brand hover:underline">
                        {trade.navLabel}
                      </Link>
                      <p className="mt-1.5 flex gap-3 text-[16px] leading-[1.65] text-ink-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                        {ex.text}
                      </p>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="rounded-lg bg-paper p-6 sm:p-8">
              <h2 className="type-h3 text-ink">Comment ça se branche</h2>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink-2"><Rich text={t.connection} /></p>
              <p className="type-caption mt-6 text-ink-3">
                {t.name} est une marque de son éditeur. Mobem Solutions n&apos;est ni partenaire ni affiliée.
              </p>
            </div>
          </Container>
        </Section>

        <Section tone="paper" aria-labelledby="faq-outil-heading">
          <Container className="max-w-[880px]">
            <h2 id="faq-outil-heading" className="type-section text-ink">
              Questions fréquentes
            </h2>
            <FaqList items={t.faq} className="mt-8" />
          </Container>
        </Section>

        {articles.length > 0 && (
          <Section tone="cream" tight aria-labelledby="guides-outil-heading">
            <Container>
              <h2 id="guides-outil-heading" className="type-section text-ink">
                Guides pratiques
              </h2>
              <div className={cn("mt-8 md:grid md:grid-cols-3 md:gap-4", SCROLL_ROW)}>
                {articles.map((a) => (
                  <ArticleCard key={a.slug} article={a} className={SCROLL_ITEM} />
                ))}
              </div>
              <SwipeHint />
              <p className="mt-10 text-[15px] text-ink-2">
                Autres outils :{" "}
                {others.map((o, i) => (
                  <span key={o.slug}>
                    <Link href={`/outils/${o.slug}`} className="font-semibold text-ink underline underline-offset-2 hover:text-brand">
                      {o.name}
                    </Link>
                    {i < others.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            </Container>
          </Section>
        )}

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
