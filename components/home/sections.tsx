import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Globe, Linkedin, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { PRICING, type Plan, FOUNDER, FAQ, SERVICES, TRADES } from "@/lib/automation-content"
import { Container, Section, SectionHeading, SourceCaption, FaqList, Eyebrow, FlowLine, SCROLL_ROW, SCROLL_ITEM, SwipeHint } from "@/components/home/primitives"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { TrustHosting } from "@/components/home/trust-hosting"
import { TradeCards, BeforeAfterFigure } from "@/components/home/trade-cards"
import { MethodSteps } from "@/components/home/method-steps"
import { FiguresSection } from "@/components/home/figures"
import { TOOL_LOGOS, ToolLogo } from "@/components/home/tool-logos"
import { ContactButton } from "@/components/contact-form"
import { Illustration } from "@/components/ui/photo"
import { CopyEmailButton } from "@/components/ui/copy-email-button"
import { Rich } from "@/lib/rich"

/* ─── Hero ────────────────────────────────────────── */
/** Titre centré, puis une bande de trois cadres colorés : celui du milieu au premier plan, les deux autres qui dépassent. */
export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-cream pt-32 sm:pt-40" aria-labelledby="hero-heading">
      <Container className="flex flex-col items-center text-center">
        <h1 id="hero-heading" className="type-display max-w-[15ch] text-ink text-balance animate-in fade-in-0 slide-in-from-bottom-2 duration-700">
          Vos tâches administratives tournent toutes seules.
        </h1>
        <p className="type-lead mt-7 max-w-[56ch] text-ink-2">
          Relances, collecte de pièces, preuves d&apos;audit, tri des mails : nous repérons ce qui vous fait perdre du temps,
          l&apos;automatisons <strong className="font-semibold text-ink">sur vos propres outils</strong>, et <mark className="hl">mesurons les heures que vous récupérez</mark>.
        </p>
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5">
          <BookingButton className="max-sm:w-full">
            Réserver un échange de 20 min
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </BookingButton>
          <a href="#exemples" className="link-arrow min-h-[48px] text-[15px]">
            Voir les exemples
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-5 max-w-[56ch] text-[14px] leading-[1.6] text-ink-2">
          20 minutes en visio, gratuit et sans engagement. Nous vous montrons l&apos;automatisation adaptée à votre métier et nous
          voyons ensemble ce qui peut être automatisé chez vous.
        </p>
        <BookingNotice className="max-w-[56ch]" />
        <Link
          href="/sites-internet"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[14px] text-ink-2 shadow-sm ring-1 ring-ink/5 transition-colors hover:text-ink"
        >
          <Globe className="h-4 w-4 text-brand" strokeWidth={1.75} aria-hidden="true" />
          <span>
            Mobem crée aussi des <strong className="font-semibold text-ink">sites internet</strong>, pour les entreprises, les associations et les particuliers
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </Container>

      {/* Bande de cadres colorés */}
      <div className="relative mt-8 flex items-end justify-center gap-2 pb-10 sm:mt-14 sm:pb-16 lg:gap-6 lg:pb-24" aria-hidden="true">
        <Illustration name="rab-2" className="hidden w-[24vw] max-w-[320px] shrink-0 md:block" sizes="320px" />
        <Illustration name="apres-1" className="w-[62vw] max-w-[460px] shrink-0 md:w-[36vw]" sizes="460px" priority />
        <Illustration name="maintenir-2" className="hidden w-[24vw] max-w-[320px] shrink-0 md:block" sizes="320px" />
      </div>
    </section>
  )
}

/* ─── Outils compatibles : des pastilles colorées ─── */
/** Chaque pastille mène à la page de l'outil (ou à la liste des outils compatibles). */
const TOOL_LINKS: Record<string, string> = {
  Gmail: "/outils/google-workspace",
  "Google Sheets": "/outils/google-workspace",
  "Google Drive": "/outils/google-workspace",
  Outlook: "/outils/microsoft-365",
  Excel: "/outils/microsoft-365",
  Notion: "/outils/notion",
}

const TOOL_TONES = ["bg-peach", "bg-sky", "bg-sage", "bg-butter", "bg-lavender", "bg-ink text-white", "bg-peach", "bg-sage"]

export function ToolsStrip({ tone = "sand" }: { tone?: "sand" | "paper" | "cream" }) {
  return (
    <Section tone={tone} tight aria-labelledby="outils-heading">
      <Container className="flex flex-col items-center text-center">
        <h2 id="outils-heading" className="type-h3 text-ink">
          Fonctionne avec vos outils actuels
        </h2>
        <ul className="mt-8 flex max-w-[900px] flex-wrap justify-center gap-3">
          {TOOL_LOGOS.map((tool, i) => (
            <li key={tool.name}>
              <Link
                href={TOOL_LINKS[tool.name] ?? "/outils"}
                className={cn(
                  "flex items-center gap-2.5 rounded-full px-5 py-3 text-[15.5px] font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5",
                  TOOL_TONES[i % TOOL_TONES.length]
                )}
              >
                <ToolLogo tool={tool} className="h-[18px] w-[18px]" />
                {tool.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/outils" className="link-arrow mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-brand">
          Tous les outils compatibles, dont Pennylane et Sellsy
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Container>
    </Section>
  )
}

/* ─── Prestations : grille asymétrique de cartes pastel ─── */
const BENEFITS = [
  {
    title: "Moins de saisie",
    text: "Les informations reçues, bulletins, factures ou formulaires, sont **extraites et reportées** dans vos tableaux ou votre logiciel métier.",
    tone: "bg-sky",
    span: "md:col-span-4",
  },
  {
    title: "Moins de relances",
    text: "Les relances partent au bon moment, au bon interlocuteur, et ==continuent jusqu'à réception==.",
    tone: "bg-peach",
    span: "md:col-span-3",
  },
  {
    title: "Moins de documents à rechercher",
    text: "Chaque pièce reçue est renommée et rangée dans le bon dossier. **Un tableau montre ce qui manque.**",
    tone: "bg-sage",
    span: "md:col-span-3",
  },
]

export function Benefits() {
  const [saisie, relances, documents] = BENEFITS
  return (
    <Section tone="cream" aria-labelledby="benefices-heading">
      <Container>
        <div className="grid gap-4 md:grid-cols-6 md:gap-5">
          {/* Ligne 1 : l'intention, puis la première promesse */}
          <div className="flex flex-col justify-end pb-2 md:col-span-2 md:pr-4">
            <Eyebrow>Nos prestations</Eyebrow>
            <h2 id="benefices-heading" className="type-section mt-4 text-ink">
              Moins de temps perdu, chaque semaine
            </h2>
          </div>
          {/* Mobile : les trois promesses défilent ; au-delà, grille asymétrique */}
          {[saisie, relances, documents].map((b, i) => (
            <article
              key={b.title}
              className={cn("rounded-lg p-7 sm:p-10 max-md:hidden", i === 0 ? "md:col-span-4" : "md:col-span-3", b.tone)}
              data-animate=""
              data-delay={String(i * 100)}
            >
              <h3 className="type-h3 max-w-[18ch] text-ink">{b.title}</h3>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.65] text-ink/75"><Rich text={b.text} /></p>
            </article>
          ))}
          <div className={cn("md:hidden", SCROLL_ROW)}>
            {[saisie, relances, documents].map((b) => (
              <article key={b.title} className={cn("rounded-lg p-6", b.tone, SCROLL_ITEM)}>
                <h3 className="type-h3 text-ink">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink/75"><Rich text={b.text} /></p>
              </article>
            ))}
          </div>
          {/* Ligne 3 : la liste des prestations, et une photo */}
          <article className="rounded-lg bg-butter p-6 sm:p-10 md:col-span-4" data-animate="" data-delay="100">
            <h3 className="type-h3 text-ink">Les tâches que nous prenons en charge</h3>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.65] text-ink/75">
              Nous identifions les tâches répétitives, construisons des automatisations adaptées à vos outils existants, puis mesurons le temps gagné.
            </p>
            <ul className="mt-5 grid gap-x-6 gap-y-2 sm:mt-6 sm:grid-cols-2 sm:gap-y-2.5">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-[14.5px] leading-[1.45] text-ink sm:text-[15px]">
                  <Check className="mt-[3px] h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] text-ink/75">En complément : des sites vitrines reliés à vos automatisations, sur devis.</p>
          </article>
          <div className="relative min-h-[300px] overflow-hidden rounded-lg bg-peach max-md:hidden md:col-span-2" data-animate="" data-delay="200">
            <Illustration name="avant-2" className="absolute inset-0 m-auto aspect-auto h-full w-full" sizes="380px" />
          </div>
        </div>
        <FiguresSection />
      </Container>
    </Section>
  )
}

/* ─── Métiers : rangée de cartes à faire défiler ─── */
export function TradeRows() {
  return (
    <Section id="exemples" tone="paper" className="overflow-hidden" aria-labelledby="exemples-heading">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading id="exemples-heading" eyebrow="Exemples par métier" title="Ce qui tourne tout seul, métier par métier" />
          <div>
            <p className="type-lead text-ink-2">
              Trois métiers où les mêmes tâches reviennent chaque semaine. Voici ce qui se déclenche tout seul, et le temps que ça représente.
            </p>
            <Link href="/metiers" className="link-arrow mt-4 text-[15px]">
              Tous les métiers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
      <TradeCards />
    </Section>
  )
}

/* ─── Métier mis en avant : titre, accordéon des tâches, photo dans un cadre ─── */
export function FeaturedTrade() {
  const trade = TRADES.find((t) => t.priority) ?? TRADES[0]
  return (
    <Section tone="cream" aria-labelledby="formation-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow accent>{trade.eyebrow}</Eyebrow>
          <h2 id="formation-heading" className="type-section mt-4 max-w-[16ch] text-ink text-balance">
            {trade.headline}
          </h2>
          <p className="type-lead mt-5 max-w-[52ch] text-ink-2"><Rich text={trade.intro} /></p>
          <div className="mt-8 border-t border-ink/10">
            {trade.tasks.map((task, i) => (
              <details key={task.title} className="faq-details group border-b border-ink/10" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4">
                  <span className="faq-q text-[16.5px] font-semibold text-ink transition-colors">{task.title}</span>
                  <span className="faq-icon grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/15 text-ink-2" aria-hidden="true">
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </summary>
                <p className="max-w-[56ch] pb-5 pr-10 text-[15.5px] leading-[1.65] text-ink-2"><Rich text={task.text} /></p>
              </details>
            ))}
          </div>
          <FlowLine steps={trade.flow.map((n) => n.label)} className="mt-6" />
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <BeforeAfterFigure trade={trade} size="lg" />
            <Link href={trade.href} className="btn-secondary">
              Voir la page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Illustration name={trade.illustrations[1]} className="mx-auto w-full max-w-[260px] max-lg:order-first sm:max-w-[540px] lg:order-none" />
      </Container>
    </Section>
  )
}

/* ─── Avant / après ─── */
export function BeforeAfterBand() {
  const trade = TRADES.find((t) => t.priority) ?? TRADES[0]
  return (
    <Section tone="paper" aria-labelledby="avant-apres-heading">
      <Container>
        <SectionHeading id="avant-apres-heading" eyebrow="Au quotidien" title="Votre semaine, avant et après" align="center" />
        <div className={cn("mx-auto mt-8 max-w-[1040px] md:mt-12 md:grid md:grid-cols-2 md:gap-5", SCROLL_ROW)}>
          <div className={cn("rounded-lg bg-peach p-6 sm:p-10", SCROLL_ITEM)} data-animate="">
            <Illustration name="avant-1" className="mx-auto -mt-2 mb-3 w-[140px] sm:w-[220px]" sizes="220px" />
            <p className="type-h3 text-ink">À la main</p>
            <ul className="mt-6 flex flex-col gap-4">
              {trade.before.map((item) => (
                <li key={item} className="flex gap-3 text-[15.5px] leading-[1.6] text-ink/80">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={cn("rounded-lg bg-sage p-6 sm:p-10", SCROLL_ITEM)} data-animate="" data-delay="100">
            <Illustration name="apres-2" className="mx-auto -mt-2 mb-3 w-[140px] sm:w-[220px]" sizes="220px" />
            <p className="type-h3 text-ink">Avec Mobem</p>
            <ul className="mt-6 flex flex-col gap-4">
              {trade.after.map((item) => (
                <li key={item} className="flex gap-3 text-[15.5px] leading-[1.6] text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="type-caption mx-auto mt-5 max-w-[1040px] text-center text-ink-3">
          Exemple d&apos;un organisme de formation. Le temps gagné se mesure chez vous, avant et après.
        </p>
      </Container>
    </Section>
  )
}

/* ─── Démo ────────────────────────────────────────── */
const DEMO_NICHES = ["Organismes de formation", "Courtiers en assurance", "Cabinets comptables", "Votre cas"]

export function DemoBand() {
  return (
    <Section tone="cream" aria-labelledby="demo-heading">
      <Container className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Illustration name="diagnostiquer-1" alt="Deux personnes échangent autour d'une petite table, l'une prend des notes" className="mx-auto w-full max-w-[260px] max-lg:order-2 sm:max-w-[520px]" />
        <div>
          <SectionHeading
            id="demo-heading"
            eyebrow="Échange gratuit · 20 minutes"
            title="Voyez-le tourner, avant de décider."
            text="Un échange de 20 min, en visio, sur votre métier : nous vous montrons les relances et suivis automatisés en direct et nous répondons à vos questions."
          />
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Démos possibles">
            {DEMO_NICHES.map((niche, i) => (
              <li key={niche} className={cn("rounded-full px-4 py-2 text-[14px] font-semibold text-ink", ["bg-butter", "bg-lavender", "bg-peach", "bg-sage"][i])}>
                {niche}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <BookingButton className="max-sm:w-full" />
            <a href="#exemples" className="link-arrow min-h-[48px] justify-center text-[15px]">
              Voir les exemples
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <BookingNotice className="max-w-[56ch]" />
        </div>
      </Container>
    </Section>
  )
}

/* ─── Méthode ─────────────────────────────────────── */
export function Method({ tone = "paper" }: { tone?: "cream" | "paper" }) {
  return (
    <Section id="methode" tone={tone} aria-labelledby="methode-heading">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="methode-heading"
            eyebrow="La méthode"
            title="Diagnostiquer avant de prescrire."
            text="Nous ne vendons pas un logiciel. Nous regardons comment vous travaillez, automatisons ce qui vaut la peine de l'être, puis mesurons."
          />
          <Link href="/methode" className="link-arrow shrink-0 text-[15px]">
            La méthode en détail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <MethodSteps />
      </Container>
    </Section>
  )
}

/* ─── Confiance : bloc aubergine ─── */
export function Trust({ tone = "cream" }: { tone?: "cream" | "paper" }) {
  return (
    <section className={cn("px-3 py-6 sm:px-5 lg:py-10", tone === "paper" ? "bg-paper" : "bg-cream")} aria-labelledby="trust-heading">
      <div className="mx-auto max-w-[1360px] rounded-[32px] bg-plum py-[72px] text-white sm:py-20 lg:py-[104px]">
        <Container>
          <SectionHeading
            id="trust-heading"
            eyebrow="Confiance"
            title="Vos outils restent les vôtres."
            text="Votre automatisation est hébergée en Europe, chez nous ou chez vous : c'est vous qui choisissez."
            inverted
          />
          <TrustHosting />
        </Container>
      </div>
    </section>
  )
}

/* ─── Tarifs ──────────────────────────────────────── */
const PLAN_TONES: Record<Plan["icon"], string> = {
  decouverte: "bg-butter",
  pilote: "bg-peach",
  pack: "bg-lavender",
  premium: "bg-sky",
  maintenance: "bg-sage",
}

/** Carte d'une formule : en-tête pastel avec le prix, puis le détail sur fond blanc. */
export function PlanCard({ plan, className }: { plan: Plan; className?: string }) {
  return (
    <div className={cn("flex w-full flex-col overflow-hidden rounded-lg bg-paper shadow-sm ring-1 ring-ink/5 transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-md", className)}>
      <div className={cn("p-6 sm:p-7", PLAN_TONES[plan.icon])}>
        <h3 className="font-sans text-[16px] font-semibold text-ink">{plan.name}</h3>
        <p className="mt-6 whitespace-nowrap font-display text-[44px] font-[420] leading-none tracking-[-0.03em] text-ink">{plan.price}</p>
        <p className="mt-2 text-[14px] text-ink/70">{plan.unit}</p>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {plan.featured && <p className="mb-3 text-[13px] font-semibold text-brand">Pour commencer</p>}
        <p className="text-[15px] leading-[1.6] text-ink-2">{plan.text}</p>
        <ul className="mt-6 flex flex-col gap-2.5">
          {plan.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[1.5] text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-2 pt-8">
          {plan.featured && <BookingButton className="w-full">Réserver un échange</BookingButton>}
          <Link href={plan.href} className={cn("w-full", plan.featured ? "btn text-ink hover:text-brand" : "btn-secondary")}>
            Voir le détail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}

/** Formule premium : grande carte horizontale, sous les quatre autres. */
export function PremiumPlanCard({ plan }: { plan: Plan }) {
  return (
    <div className="grid overflow-hidden rounded-lg bg-paper shadow-sm ring-1 ring-ink/5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col justify-between gap-8 bg-plum p-7 text-white sm:p-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-sans text-[16px] font-semibold">{plan.name}</h3>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-butter">Premium</span>
          </div>
          <p className="mt-6 whitespace-nowrap font-display text-[52px] font-[420] leading-none tracking-[-0.03em]">{plan.price}</p>
          <p className="mt-2 text-[14px] text-white/75">{plan.unit}</p>
        </div>
        <p className="max-w-[44ch] text-[16px] leading-[1.6] text-white/85">{plan.text}</p>
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {plan.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          <Link href={plan.href} className="btn-secondary">
            Voir le détail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <BookingButton variant="bare" className="btn text-ink hover:text-brand">
            En parler lors d&apos;un échange
          </BookingButton>
        </div>
      </div>
    </div>
  )
}

export function Pricing({ tone = "cream" }: { tone?: "cream" | "paper" }) {
  return (
    <Section id="tarifs" tone={tone} aria-labelledby="tarifs-heading">
      <Container>
        <SectionHeading
          id="tarifs-heading"
          eyebrow="Tarifs"
          title="On commence petit, on mesure, puis vous décidez"
          text="Le premier échange est gratuit. Ensuite, un pilote sur une seule tâche permet de vérifier le gain avant d'aller plus loin."
          align="center"
        />
        <ul className={cn("mt-8 sm:mt-14 md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-4", SCROLL_ROW)}>
          {PRICING.map((plan, i) => (
            <li key={plan.name} className={cn("flex", SCROLL_ITEM, plan.premium && "md:hidden")} data-animate="" data-delay={String(Math.min(i, 3) * 100)}>
              <PlanCard plan={plan} />
            </li>
          ))}
        </ul>
        <SwipeHint />
        {PRICING.filter((p) => p.premium).map((plan) => (
          <div key={plan.name} className="mt-5 max-md:hidden" data-animate="">
            <PremiumPlanCard plan={plan} />
          </div>
        ))}
        <SourceCaption className="mx-auto mt-6 max-w-[80ch] text-center">
          Prix indicatifs, TVA non applicable (art. 293 B du CGI). Le devis final dépend du nombre de tâches et des outils à connecter.
        </SourceCaption>
        <BookingNotice className="mx-auto max-w-[56ch] text-center" />

        {/* Seconde activité : les sites internet */}
        <div className="mx-auto mt-10 flex max-w-[820px] flex-col items-start gap-4 rounded-lg bg-sand px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-8 sm:py-4">
          <p className="flex items-start gap-3 text-[15px] leading-[1.55] text-ink-2 sm:items-center">
            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-ink-3 sm:mt-0" strokeWidth={1.75} aria-hidden="true" />
            <span>
              <span className="font-semibold text-ink">Besoin d&apos;un site internet ?</span> Sites sur mesure pour tous,
              dès <span className="font-semibold text-ink">1 200 €</span>, et reliés à vos automatisations si vous le souhaitez.
            </span>
          </p>
          <Link href="/sites-internet" className="link-arrow shrink-0 text-[14px]">
            Voir l&apos;offre
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  )
}

/* ─── Fondateur ──────────────────────────────────── */
export function Founder() {
  return (
    <Section id="fondateur" tone="paper" aria-labelledby="fondateur-heading">
      <Container>
        <div className="mx-auto flex max-w-[880px] flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
          <div className="shrink-0 self-start rounded-md bg-lavender p-2.5">
            <div className="relative h-32 w-32 overflow-hidden rounded-[12px] bg-sand sm:h-36 sm:w-36">
              <Image
                src={FOUNDER.photo}
                alt={`Portrait de ${FOUNDER.name}`}
                fill
                sizes="144px"
                className="object-cover object-[50%_25%] grayscale"
              />
            </div>
          </div>
          <div>
            <Eyebrow>Le fondateur</Eyebrow>
            <h2 id="fondateur-heading" className="type-section mt-4 text-ink">
              {FOUNDER.name}
            </h2>
            <p className="mt-3 text-[16px] font-medium text-ink-2">{FOUNDER.role}</p>
            {FOUNDER.bio.map((p) => (
              <p key={p} className="type-lead mt-6 max-w-[56ch] text-ink-2">
                {p}
              </p>
            ))}
            <div className="mt-14 flex flex-wrap gap-3">
              <CopyEmailButton email={FOUNDER.email} />
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary max-sm:w-full" aria-label="Profil LinkedIn d’Arnaud Clavier">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

/* ─── FAQ ─────────────────────────────────────────── */
export function Faq({
  items = FAQ,
  title = "Ce qu'on nous demande avant un premier échange",
  id = "faq",
  tone = "paper",
}: {
  items?: { question: string; answer: string }[]
  title?: string
  id?: string
  tone?: "cream" | "paper"
}) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id={`${id}-heading`} eyebrow="Questions fréquentes" title={title} />
          <div className="mt-8 hidden rounded-lg bg-lavender p-6 lg:block">
            <p className="type-h3 text-ink">Une autre question ?</p>
            <ContactButton className="link-arrow mt-3 text-[15px]">
              Nous écrire
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ContactButton>
          </div>
        </div>
        <FaqList items={items} />
      </Container>
    </Section>
  )
}
