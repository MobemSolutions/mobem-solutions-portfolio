import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, FaqList, Eyebrow, SCROLL_ROW, SCROLL_ITEM, SwipeHint } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { BookingButton } from "@/components/booking-button"
import { ArticleCard } from "@/components/resources/article-card"
import { ChecklistOffer } from "@/components/checklist/checklist-offer"
import { getTrade, FOUNDER } from "@/lib/automation-content"
import { ARTICLES, getArticle, readingTime, formatDate } from "@/lib/articles"
import { getToolPage } from "@/lib/tools-content"
import { cn } from "@/lib/utils"
import { Rich, plain } from "@/lib/rich"

const BASE = "https://mobem-solutions.com"
const anchor = (i: number) => `partie-${i + 1}`

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug)
  if (!a) return {}
  const url = `${BASE}/ressources/${a.slug}`
  return {
    title: `${a.metaTitle} | Mobem Solutions`,
    description: a.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: a.metaTitle, description: a.description, url, publishedTime: a.date, locale: "fr_FR", siteName: "Mobem Solutions" },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug)
  if (!a) notFound()
  const trade = getTrade(a.trade)!
  const url = `${BASE}/ressources/${a.slug}`
  const related = [...ARTICLES.filter((x) => x.trade === a.trade && x.slug !== a.slug), ...ARTICLES.filter((x) => x.trade !== a.trade)].slice(0, 3)
  const tools = a.tools.map(getToolPage).filter((t) => !!t)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        inLanguage: "fr-FR",
        mainEntityOfPage: url,
        url,
        image: `${BASE}/opengraph-image.png`,
        author: { "@type": "Person", name: FOUNDER.name, url: `${BASE}/a-propos`, sameAs: [FOUNDER.linkedin] },
        publisher: { "@id": `${BASE}/#organization` },
        about: trade.audience,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: BASE },
          { "@type": "ListItem", position: 2, name: "Ressources", item: `${BASE}/ressources` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plain(f.answer) } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main-content">
        <header className="bg-cream pb-10 pt-28 sm:pt-36 lg:pb-14 lg:pt-40">
          <Container>
            <div className="max-w-[860px]">
            <nav aria-label="Fil d'Ariane" className="type-meta text-ink-3">
              <Link href="/ressources" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Ressources
              </Link>
            </nav>
            <Eyebrow accent className="mt-8">
              <Link href={`/ressources#${trade.slug}`} className="hover:underline">
                {trade.navLabel}
              </Link>
            </Eyebrow>
            <h1 className="type-title mt-4 text-ink text-balance">{a.title}</h1>
            <p className="type-lead mt-6 text-ink-2"><Rich text={a.intro} /></p>
            <p className="mt-6 text-[14px] text-ink-3">
              Par {FOUNDER.name} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {readingTime(a)} min de lecture
            </p>
            </div>
          </Container>
        </header>

        <Section tone="paper" className="!pt-12 sm:!pt-16">
          <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <article className="min-w-0 max-w-[68ch]">
              {a.sections.map((s, i) => (
                <section key={s.heading} id={anchor(i)} className="scroll-mt-24 [&+&]:mt-12">
                  <h2 className="font-display text-[26px] font-[450] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[30px]">{s.heading}</h2>
                  {s.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)} className="mt-4 text-[17px] leading-[1.75] text-ink-2">
                      <Rich text={p} />
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-5 flex flex-col gap-3">
                      {s.list.map((item) => (
                        <li key={item} className="flex gap-3 text-[16.5px] leading-[1.65] text-ink-2">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                          <Rich text={item} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="mt-12 rounded-lg bg-lavender p-6 sm:p-8">
                <p className="type-h3 text-ink">Ce qui reste entre vos mains</p>
                <p className="mt-3 text-[16px] leading-[1.7] text-ink/80"><Rich text={a.human} /></p>
              </div>

              <div className="mt-4 rounded-lg bg-butter p-6 sm:p-8">
                <p className="type-h3 text-ink">À retenir</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {a.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 text-[16px] leading-[1.6] text-ink">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                      <Rich text={t} />
                    </li>
                  ))}
                </ul>
              </div>

              <h2 className="mt-14 font-display text-[26px] font-[450] leading-[1.2] text-ink sm:text-[30px]">Questions fréquentes</h2>
              <FaqList items={a.faq} className="mt-6" />
            </article>

            {/* Colonne : sommaire, métier, rendez-vous */}
            <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
              <nav aria-label="Sommaire" className="rounded-lg bg-cream p-6 max-lg:hidden">
                <p className="text-[14px] font-semibold text-ink">Sommaire</p>
                <ol className="mt-3 flex flex-col gap-2 text-[14.5px] leading-[1.45]">
                  {a.sections.map((s, i) => (
                    <li key={s.heading}>
                      <a href={`#${anchor(i)}`} className="text-ink-2 transition-colors hover:text-brand">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="rounded-lg bg-ink p-6 text-white">
                <p className="font-display text-[21px] font-[450] leading-[1.2]">Voir ce que ça donnerait chez vous</p>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-white/75">20 minutes en visio, une démo sur votre métier. Gratuit et sans engagement.</p>
                <BookingButton variant="light" className="mt-5 w-full">
                  Réserver un échange
                </BookingButton>
              </div>
              <ChecklistOffer trade={a.trade} compact />
              <Link href={trade.href} className="card-link flex items-center justify-between gap-3 rounded-lg bg-cream p-5 text-[15px] font-semibold text-ink">
                Automatisations pour les {trade.navLabel.toLowerCase()}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              {tools.length > 0 && (
                <div className="rounded-lg bg-cream p-5">
                  <p className="text-[14px] font-semibold text-ink">Outils évoqués</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {tools.map((t) => (
                      <li key={t.slug}>
                        <Link href={`/outils/${t.slug}`} className={cn("inline-flex rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold text-ink", t.tone)}>
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </Container>
        </Section>

        <Section tone="cream" tight aria-labelledby="a-lire-heading">
          <Container>
            <h2 id="a-lire-heading" className="type-section text-ink">
              À lire aussi
            </h2>
            <div className={cn("mt-8 md:grid md:grid-cols-3 md:gap-4", SCROLL_ROW)}>
              {related.map((r) => (
                <ArticleCard key={r.slug} article={r} className={SCROLL_ITEM} />
              ))}
            </div>
            <SwipeHint />
          </Container>
        </Section>

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
