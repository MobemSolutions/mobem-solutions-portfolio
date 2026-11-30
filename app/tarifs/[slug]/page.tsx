import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, FaqList, Eyebrow, SCROLL_ROW, SCROLL_ITEM, SwipeHint } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { PricingIcon } from "@/components/home/pricing-icons"
import { PlanCard } from "@/components/home/sections"
import { PRICING, getPlan } from "@/lib/automation-content"
import { cn } from "@/lib/utils"

export function generateStaticParams() {
  return PRICING.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const plan = getPlan((await params).slug)
  if (!plan) return {}
  const url = `https://mobem-solutions.com${plan.href}`
  return {
    title: plan.featured ? `${plan.name} | Mobem Solutions` : `${plan.name} · ${plan.price} | Mobem Solutions`,
    description: `${plan.tagline} ${plan.text}`,
    alternates: { canonical: url },
    openGraph: { title: `${plan.name} | Mobem Solutions`, description: plan.tagline, url },
  }
}

export default async function PlanPage({ params }: { params: Promise<{ slug: string }> }) {
  const plan = getPlan((await params).slug)
  if (!plan) notFound()
  const others = PRICING.filter((p) => p.slug !== plan.slug)

  return (
    <>
      <Header />
      <main id="main-content">
        {/* En-tête : la formule, son prix, et l'action */}
        <section className="bg-cream pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40" aria-labelledby="plan-heading">
          <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 [&>*]:min-w-0">
            <div className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-both">
              <nav aria-label="Fil d'Ariane" className="type-meta text-ink-3">
                <Link href="/#tarifs" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Tarifs
                </Link>
              </nav>
              <Eyebrow accent className="mt-8">
                {plan.name}
              </Eyebrow>
              <h1 id="plan-heading" className="type-title mt-5 max-w-[18ch] text-ink text-balance">
                {plan.tagline}
              </h1>
              <p className="type-lead mt-6 max-w-[54ch] text-ink-2">{plan.forWho}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <BookingButton>
                  Réserver un échange de 20 min
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BookingButton>
              </div>
              <p className="mt-5 type-meta text-ink-2">20 min en visio · Gratuit et sans engagement · Hébergé en Europe</p>
              <BookingNotice />
            </div>

            {/* Fiche prix */}
            <div className={cn("card relative p-7 shadow-lg sm:p-9", plan.featured && "border-brand/40")}>
              {plan.featured && <span className="absolute inset-x-0 top-0 h-[3px] rounded-t-md bg-brand" aria-hidden="true" />}
              <div className="flex items-center justify-between">
                <PricingIcon name={plan.icon} />
                <span className="eyebrow text-ink-3">{plan.name}</span>
              </div>
              <p className="mt-8 font-display text-[48px] font-[450] leading-none tracking-[-0.04em] text-ink">{plan.price}</p>
              <p className="mt-2 text-[15px] text-ink-3">{plan.unit}</p>
              {!plan.featured && <p className="mt-1 text-[12.5px] text-ink-3">TVA non applicable, art. 293 B du CGI</p>}
              <ul className="mt-7 flex flex-col gap-3 border-t border-line pt-6">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* Déroulé */}
        <Section tone="paper" aria-labelledby="deroule-heading">
          <Container>
            <SectionHeading id="deroule-heading" eyebrow="Comment ça se passe" title="Trois étapes, sans surprise." />
            <ol className="relative mt-12 grid gap-4 md:grid-cols-3">
              {plan.steps.map((step, i) => (
                <li key={step.title} className="card flex flex-col bg-cream/60 p-6 sm:p-7" data-animate="" data-delay={String(i * 100)}>
                  <span
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-full border font-display text-[14px] font-[450]",
                      i === 0 ? "border-brand bg-brand text-white" : "border-brand bg-paper text-brand"
                    )}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="type-h3 mt-6 text-ink">{step.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-2">{step.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        {/* Ce que vous obtenez + questions */}
        <Section aria-labelledby="livrables-heading">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading id="livrables-heading" eyebrow="Ce que vous obtenez" title="Concrètement." />
              <ul className="card mt-8 divide-y divide-line">
                {plan.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3.5 px-5 py-4 text-[15.5px] leading-[1.55] text-ink sm:px-6">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading eyebrow="Questions fréquentes" title="Vos questions." />
              <FaqList items={plan.faq} className="mt-8" />
            </div>
          </Container>
        </Section>

        {/* Les autres formules */}
        <Section tone="cream" aria-labelledby="choisir-heading">
          <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading id="choisir-heading" eyebrow="Comment choisir" title="Quelle formule pour quelle situation ?" />
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              {[
                ["Vous ne savez pas encore quoi automatiser", "L'échange découverte : 20 minutes pour repérer ce qui vaut la peine d'être automatisé."],
                ["Une tâche précise vous coûte du temps chaque semaine", "Le pilote : une automatisation, mesurée avant et après, pour vérifier le gain."],
                ["Plusieurs tâches d'un même métier s'enchaînent", "Le pack métier : les automatisations clés de votre métier, pensées ensemble."],
                ["Tout un processus mobilise plusieurs outils et plusieurs personnes", "Le déploiement global : un processus complet, avec intégrations, tests et accompagnement."],
                ["Vos automatisations tournent déjà", "La maintenance : surveillance, alertes et ajustements quand vos outils évoluent."],
              ].map(([q, a]) => (
                <div key={q} className="grid gap-2 py-5 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                  <dt className="text-[16px] font-semibold text-ink">{q}</dt>
                  <dd className="text-[15.5px] leading-[1.65] text-ink-2">{a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>

        <Section tone="paper" tight aria-labelledby="autres-formules">
          <Container>
            <Eyebrow as="h2" id="autres-formules">
              Les autres formules
            </Eyebrow>
            <ul className={cn("mt-6 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3", SCROLL_ROW)}>
              {others.map((p) => (
                <li key={p.slug} className={cn("flex", SCROLL_ITEM)}>
                  <PlanCard plan={p} />
                </li>
              ))}
            </ul>
            <SwipeHint />
          </Container>
        </Section>

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
