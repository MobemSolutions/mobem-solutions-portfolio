import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, Eyebrow, FlowLine, SCROLL_ROW, SCROLL_ITEM, SwipeHint } from "@/components/home/primitives"
import { cn } from "@/lib/utils"
import { FLOW_ICONS } from "@/components/automation/flow-icons"
import { ClosingBand } from "@/components/home/closing-band"
import { CalculatorSection } from "@/components/calculator/calculator-section"
import { ChecklistOffer } from "@/components/checklist/checklist-offer"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { Illustration } from "@/components/ui/photo"
import { BeforeAfterFigure } from "@/components/home/trade-cards"
import { Trust, ToolsStrip, Faq } from "@/components/home/sections"
import { FAQ, TRADES, type Trade } from "@/lib/automation-content"
import { articlesForTrade } from "@/lib/articles"
import { ArticleCard } from "@/components/resources/article-card"
import { Rich } from "@/lib/rich"

export function TradePage({ trade }: { trade: Trade }) {
  const others = TRADES.filter((t) => t.slug !== trade.slug)
  const url = `https://mobem-solutions.com${trade.href}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: trade.metaTitle.replace(" | Mobem Solutions", ""),
        description: trade.metaDescription,
        url,
        audience: { "@type": "BusinessAudience", name: trade.audience },
        provider: { "@id": "https://mobem-solutions.com/#organization" },
        areaServed: "FR",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: "https://mobem-solutions.com" },
          { "@type": "ListItem", position: 2, name: "Métiers", item: "https://mobem-solutions.com/metiers" },
          { "@type": "ListItem", position: 3, name: trade.navLabel, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main-content">
        {/* En-tête : le métier, la promesse, l'interface de démonstration */}
        <section className="bg-cream pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40" aria-labelledby="trade-heading">
          <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-12 [&>*]:min-w-0">
            <div className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-both">
              <nav aria-label="Fil d'Ariane" className="type-meta text-ink-3">
                <Link href="/metiers" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Métiers
                </Link>
              </nav>
              <Eyebrow accent className="mt-8">
                {trade.audience}
              </Eyebrow>
              <h1 id="trade-heading" className="type-title mt-5 max-w-[17ch] text-ink text-balance">
                {trade.headline}
              </h1>
              <p className="type-lead mt-6 max-w-[56ch] text-ink-2"><Rich text={trade.intro} /></p>
              <FlowLine steps={trade.flow.map((n) => n.label)} className="mt-5" />
              <div className="mt-8 border-t border-line pt-6">
                <BeforeAfterFigure trade={trade} size="lg" />
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <BookingButton>
                  Réserver un échange de 20 min
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BookingButton>
                <a href="#taches" className="link-arrow min-h-[46px] justify-center text-[15px]">
                  Ce que nous automatisons
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 type-meta text-ink-2">20 min en visio · Gratuit et sans engagement</p>
              <BookingNotice className="max-w-[56ch]" />
            </div>
            <Illustration name={trade.illustrations[0]} alt={trade.photo.alt} priority className="mx-auto w-full max-w-[560px] animate-in fade-in-0 duration-1000 fill-mode-both delay-150" />
          </Container>
        </section>

        <ToolsStrip tone="paper" />

        {/* Avant / après : le déroulé concret */}
        <Section tone="paper" aria-labelledby="deroule-heading">
          <Container>
            <SectionHeading
              id="deroule-heading"
              eyebrow="Au quotidien"
              title="Votre semaine, avant et après"
            />
            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg bg-peach p-6 sm:p-8" data-animate="">
                <Eyebrow className="text-ink/75">Aujourd&apos;hui</Eyebrow>
                <ol className="mt-6 flex flex-col">
                  {trade.before.map((item, i) => (
                    <li key={item} className="flex gap-4 border-t border-ink/10 py-4 text-[15.5px] leading-[1.6] text-ink/80 first:border-t-0 first:pt-0">
                      <span className="type-data mt-0.5 w-4 text-ink/60">{i + 1}</span>
                      <span className="flex-1"><Rich text={item} /></span>
                      <Minus className="mt-1 h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-lg bg-sage p-6 sm:p-8" data-animate="" data-delay="100">
                <Eyebrow accent>Avec l&apos;automatisation</Eyebrow>
                <ol className="mt-6 flex flex-col">
                  {trade.after.map((item, i) => (
                    <li key={item} className="flex gap-4 border-t border-ink/10 py-4 text-[15.5px] leading-[1.6] text-ink first:border-t-0 first:pt-0">
                      <span className="type-data mt-0.5 w-4 font-semibold text-brand">{i + 1}</span>
                      <span className="flex-1"><Rich text={item} /></span>
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="type-caption mt-5 text-ink-3">
              Résultat attendu : moins de manipulations et un suivi plus fiable. Le temps gagné se mesure chez vous, avant et après.
            </p>
          </Container>
        </Section>

        <CalculatorSection trade={trade.slug} tone="sand" />

        <Section tone="cream" aria-labelledby="detail-heading">
          <Container>
            <SectionHeading id="detail-heading" eyebrow="En détail" title={`Ce que nous faisons pour les ${trade.audience.toLowerCase()}`} />
            <div className={cn("mt-8 md:mt-12 md:grid md:grid-cols-3 md:gap-8", SCROLL_ROW)}>
              {trade.details.map((d) => (
                <div key={d.title} className={cn("border-t border-ink/10 pt-6 max-md:rounded-lg max-md:border-t-0 max-md:bg-paper max-md:p-6", SCROLL_ITEM)} data-animate="">
                  <h3 className="type-h3 text-ink">{d.title}</h3>
                  <p className="mt-4 text-[16px] leading-[1.7] text-ink-2"><Rich text={d.text} /></p>
                </div>
              ))}
            </div>
            <SwipeHint />
            <div className="mt-8 rounded-lg bg-lavender p-6 sm:p-10 md:mt-12">
              <p className="type-h3 text-ink">Ce qui reste entre vos mains</p>
              <p className="mt-3 max-w-[70ch] text-[16px] leading-[1.7] text-ink/80"><Rich text={trade.human} /></p>
            </div>
          </Container>
        </Section>

        <Section id="taches" aria-labelledby="taches-heading">
          <Container>
            <SectionHeading
              id="taches-heading"
              eyebrow="Ce que nous automatisons"
              title="Les tâches qui reviennent chaque semaine"
              text="Nous partons de vos mots et de vos outils. Chaque tâche est reliée à ce que vous utilisez déjà, puis mesurée."
            />
            <Illustration name={trade.illustrations[1]} className="mx-auto mt-10 w-full max-w-[380px] max-md:hidden" sizes="380px" />
            <ul className={cn("mt-8 md:mt-12 md:grid md:grid-cols-2 md:gap-4", SCROLL_ROW)}>
              {trade.tasks.map((task, i) => {
                const Icon = FLOW_ICONS[task.icon]
                return (
                  <li key={task.title} className={cn("flex gap-5 rounded-lg p-6 sm:p-8 max-md:flex-col max-md:gap-4", ["bg-butter", "bg-lavender", "bg-sage", "bg-peach"][i % 4], SCROLL_ITEM)} data-animate="" data-delay={String((i % 2) * 100)}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-brand" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="type-h3 text-ink">{task.title}</h3>
                      <p className="mt-3 text-[15.5px] leading-[1.65] text-ink/75"><Rich text={task.text} /></p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <SwipeHint />
          </Container>
        </Section>

        <Section tone="paper" tight aria-labelledby="demarrage-heading">
          <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
            <Illustration name="automatiser-2" className="mx-auto w-full max-w-[200px] lg:max-w-[360px]" sizes="360px" />
            <div>
              <h2 id="demarrage-heading" className="type-section text-ink">Comment on démarre</h2>
              <p className="type-lead mt-5 text-ink-2">
                Un échange de 20 minutes en visio : vous décrivez une semaine type, nous vous montrons l&apos;automatisation adaptée à
                votre métier. Si un gain se dessine, nous commençons par un pilote sur une seule tâche, mesuré avant et après.
              </p>
              <Link href="/methode" className="link-arrow mt-6 text-[15px]">
                La méthode en détail
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </Section>
        <Trust tone="cream" />
        <Faq id="trade-faq" tone="paper" title="Vos questions, avant un premier échange" items={[...trade.faq, ...FAQ.slice(0, 3)]} />

        <Section tone="cream" tight aria-label="Checklist à télécharger">
          <Container>
            <ChecklistOffer trade={trade.slug} />
          </Container>
        </Section>

        {articlesForTrade(trade.slug).length > 0 && (
          <Section tone="cream" tight aria-labelledby="guides-heading">
            <Container>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading id="guides-heading" eyebrow="Guides pratiques" title="Pour aller plus loin" />
                <Link href="/ressources" className="link-arrow inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-brand">
                  Toutes les ressources
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className={cn("mt-8 md:grid md:grid-cols-3 md:gap-4", SCROLL_ROW)}>
                {articlesForTrade(trade.slug).map((a) => (
                  <ArticleCard key={a.slug} article={a} className={SCROLL_ITEM} />
                ))}
              </div>
              <SwipeHint />
            </Container>
          </Section>
        )}

        <Section tone="cream" tight bordered aria-labelledby="autres-metiers">
          <Container>
            <Eyebrow as="h2" id="autres-metiers">
              Autres métiers
            </Eyebrow>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((t) => (
                <li key={t.slug}>
                  <Link href={t.href} className="card-link group flex h-full items-center justify-between gap-6 p-6">
                    <span className="flex flex-col gap-1.5">
                      <span className="text-[13px] text-ink-3">{t.eyebrow}</span>
                      <span className="type-feature text-ink">{t.headline}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-ink-4 transition-colors group-hover:text-brand" aria-hidden="true" />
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
