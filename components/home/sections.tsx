import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  Check,
  FileSearch,
  FileText,
  FolderCheck,
  Globe,
  Linkedin,
  Mail,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PRICING, type Plan, FOUNDER, FAQ, SERVICES } from "@/lib/automation-content"
import { Container, Section, SectionHeading, SourceCaption, FaqList, Eyebrow, Accent } from "@/components/home/primitives"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { HeroDemo, StatusSwap } from "@/components/home/hero-demo"
import { TrustHosting } from "@/components/home/trust-hosting"
import { TradeCards } from "@/components/home/trade-cards"
import { MethodSteps } from "@/components/home/method-steps"
import { FiguresSection } from "@/components/home/figures"
import { TOOL_LOGOS, ToolLogo } from "@/components/home/tool-logos"
import { ContactButton } from "@/components/contact-form"
import { MobemMark } from "@/components/ui/mobem-logo"
import { PricingIcon } from "@/components/home/pricing-icons"

/* ─── Hero ────────────────────────────────────────── */
export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-cream pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40" aria-labelledby="hero-heading">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.04fr] lg:gap-10">
        <div className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-both">
          {/* Bandeau d'actualité */}
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-sm border border-line bg-paper py-1.5 pl-1.5 pr-3 text-[13px] font-medium text-ink">
            <span className="rounded-[4px] bg-brand-tint px-2 py-0.5 text-[12px] font-semibold text-brand">Nouveau</span>
            <span className="truncate sm:hidden">Facture électronique 2027</span>
            <span className="truncate max-sm:hidden">Facture électronique : nous préparons vos flux pour 2027</span>
          </p>

          <h1 id="hero-heading" className="type-display mt-7 max-w-[13ch] text-ink text-balance">
            Vos tâches administratives tournent <Accent>toutes seules</Accent>.
          </h1>
          <p className="type-lead mt-6 max-w-[52ch] text-ink-2">
            Relances, collecte de pièces, preuves d&apos;audit, tri des mails : nous repérons ce qui vous fait perdre du temps,
            l&apos;automatisons sur vos propres outils, et mesurons les heures que vous récupérez.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <BookingButton>
              Réserver un échange de 20 min
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BookingButton>
            <a href="#exemples" className="link-arrow justify-center text-[15px] max-sm:min-h-[46px]">
              Voir les exemples
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 max-w-[52ch] border-l-2 border-brand pl-4 text-[14px] leading-[1.6] text-ink-2">
            20 minutes en visio, gratuit et sans engagement. Nous vous montrons l&apos;automatisation adaptée à votre métier et nous
            voyons ensemble ce qui peut être automatisé chez vous.
          </p>
          <BookingNotice className="max-w-[52ch]" />
        </div>

        <HeroDemo className="animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 fill-mode-both delay-150" />
      </Container>
    </section>
  )
}

/* ─── Outils compatibles ─────────────────────────── */
export function ToolsStrip({ tone = "cream" }: { tone?: "cream" | "paper" }) {
  return (
    <section className={cn("border-y border-line", tone === "paper" ? "bg-paper" : "bg-cream")} aria-label="Outils compatibles">
      <Container className="flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:gap-10">
        <Eyebrow className="shrink-0 lg:max-w-[21ch]">Fonctionne avec vos outils actuels</Eyebrow>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-1 lg:justify-between lg:gap-x-4">
          {TOOL_LOGOS.map((tool) => (
            <li key={tool.name} className="flex items-center gap-2 whitespace-nowrap text-[14.5px] font-medium text-ink-2 transition-colors duration-200 hover:text-ink">
              <ToolLogo tool={tool} className="h-[18px] w-[18px]" />
              {tool.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ─── Bénéfices et services ──────────────────────── */
const BENEFITS: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: FileSearch,
    title: "Moins de saisie",
    text: "Les informations reçues, bulletins, factures ou formulaires, sont extraites et reportées dans vos tableaux ou votre logiciel métier.",
  },
  {
    Icon: BellRing,
    title: "Moins de relances",
    text: "Les relances partent au bon moment, au bon interlocuteur, et continuent jusqu'à réception.",
  },
  {
    Icon: FolderCheck,
    title: "Moins de documents à rechercher",
    text: "Chaque pièce reçue est renommée et rangée dans le bon dossier. Un tableau montre ce qui manque.",
  },
]

export function Benefits() {
  return (
    <Section tone="paper" aria-labelledby="benefices-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading
            id="benefices-heading"
            eyebrow="Ce que nous automatisons"
            title={
              <>
                Moins de saisie. Moins de relances. <Accent>Moins de recherches.</Accent>
              </>
            }
            text="Nous identifions les tâches répétitives, construisons des automatisations adaptées à vos outils existants, puis mesurons le temps gagné."
          />
          <div className="lg:pt-10" data-animate="" data-delay="100">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-start gap-3 border-b border-line py-3 text-[15px] leading-[1.5] text-ink">
                  <Check className="mt-[3px] h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] text-ink-3">En complément : des sites vitrines reliés à vos automatisations, sur devis.</p>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
          {BENEFITS.map(({ Icon, title, text }, i) => (
            <li key={title} data-animate="" data-delay={String(i * 100)} className="card flex flex-col bg-cream/60 p-6 sm:p-7">
              <span className="icon-tile" aria-hidden="true">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="type-h3 mt-6 block text-ink">{title}</span>
              <span className="mt-3 block text-[15.5px] leading-[1.65] text-ink-2">{text}</span>
            </li>
          ))}
        </ul>

        <FiguresSection />
      </Container>
    </Section>
  )
}

/* ─── Métiers (exemples) ─────────────────────────── */
export function TradeRows() {
  return (
    <Section id="exemples" aria-labelledby="exemples-heading">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="exemples-heading"
            eyebrow="Exemples par métier"
            title="Ce qui tourne tout seul, métier par métier"
            text="Trois métiers où les mêmes tâches reviennent chaque semaine. Voici ce qui se déclenche tout seul, et le temps que ça représente."
          />
          <Link href="/metiers" className="link-arrow shrink-0 text-[15px]">
            Tous les métiers
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <TradeCards />
      </Container>
    </Section>
  )
}

/* ─── Démo ────────────────────────────────────────── */
const DEMO_NICHES = ["Organismes de formation", "Courtiers en assurance", "Cabinets comptables", "Votre cas"]

/** Lignes du tableau de démonstration : chacune passe de « En attente » à fait, l'une après l'autre (exemples fictifs). */
const DEMO_ROWS = [
  { who: "Cabinet Martin", what: "Pièce manquante", done: "Relance envoyée", d: "2.6s" },
  { who: "Session du 14 mars", what: "8 stagiaires", done: "Convoqués", d: "3.6s" },
  { who: "Contrat habitation", what: "Échéance le 30 juin", done: "Rappel prêt", d: "4.6s" },
  { who: "Facture fournisseur", what: "Reçue ce matin", done: "Classée", d: "5.6s" },
]

/** Étapes du traitement d'un document, de la réception à la notification. */
const PIPELINE = [
  { label: "Document reçu", meta: "Facture_mars.pdf", d: "0.2s" },
  { label: "Données extraites", meta: "Fournisseur, montant, date", d: "0.9s" },
  { label: "Envoyées au tableau", meta: "Suivi des pièces", d: "1.6s" },
  { label: "Document généré", meta: "Récapitulatif du mois", d: "2.3s" },
  { label: "Notification", meta: "Traitement terminé", d: "3s" },
]

/** Démonstration en trois temps : le document entrant, le traitement, le tableau de suivi mis à jour. */
function DemoComposition() {
  return (
    <figure className="mt-12 sm:mt-16" aria-label="Exemple : un document reçu, ses données extraites et reportées dans un tableau de suivi, puis une notification">
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1fr_1.35fr] lg:gap-5" aria-hidden="true">
        {/* 1. Document entrant */}
        <div className="card hidden flex-col p-5 lg:flex">
          <Eyebrow>1 · Entrée</Eyebrow>
          <div className="mt-5 flex-1 rounded-sm border border-line bg-cream/60 p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-[15px] font-bold text-ink">Facture</span>
              <span className="type-data text-ink-3">N° 2026-0314</span>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              {[
                ["Fournisseur", "Bureau & Co"],
                ["Date", "14/03/2026"],
                ["Montant", "1 240,00 €"],
                ["Échéance", "13/04/2026"],
              ].map(([k, v], i) => (
                <div key={k} className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="text-ink-3">{k}</span>
                  <span className="demo-row rounded-[4px] px-1.5 py-0.5 font-semibold text-ink" style={{ "--d": `${0.9 + i * 0.12}s` } as React.CSSProperties}>
                    {v}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-1.5">
              <span className="h-1.5 w-full rounded-full bg-line" />
              <span className="h-1.5 w-4/5 rounded-full bg-line" />
              <span className="h-1.5 w-3/5 rounded-full bg-line" />
            </div>
          </div>
        </div>

        {/* 2. Traitement */}
        <div className="card flex flex-col p-5">
          <Eyebrow>2 · Traitement</Eyebrow>
          <ol className="relative mt-5 flex flex-col gap-4">
            <span className="absolute bottom-3 left-[11px] top-3 w-px bg-line" />
            {PIPELINE.map((step) => (
              <li key={step.label} className="relative flex items-start gap-3">
                <span className="relative grid h-6 w-6 shrink-0 place-items-center">
                  <span className="col-start-1 row-start-1 h-6 w-6 rounded-full border border-line-2 bg-paper" />
                  <span className="demo-pop col-start-1 row-start-1 grid h-6 w-6 place-items-center rounded-full bg-brand text-white" style={{ "--d": step.d } as React.CSSProperties}>
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-semibold text-ink">{step.label}</span>
                  <span className="type-data block truncate text-ink-3">{step.meta}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* 3. Tableau de suivi */}
        <div className="ui-window flex flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="flex items-center gap-2 font-display text-[14px] font-bold text-ink">
              <MobemMark className="h-4 w-4 text-brand" />
              Relances et suivis
            </span>
            <span className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-2">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-brand" />
              En direct
            </span>
          </div>
          <ul className="flex-1">
            {DEMO_ROWS.map((row) => (
              <li key={row.who} className="demo-row flex items-center gap-3 border-b border-line px-5 py-3.5 last:border-b-0" style={{ "--d": row.d } as React.CSSProperties}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-sand text-ink-2 max-sm:hidden">
                  <FileText className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold text-ink">{row.who}</span>
                  <span className="block truncate text-[12.5px] text-ink-3">{row.what}</span>
                </span>
                <StatusSwap pending="En attente" done={row.done} delay={row.d} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="type-caption mt-4 text-center text-ink-3">Exemple illustratif, données fictives.</figcaption>
    </figure>
  )
}

/** Section démonstration : l'échange de 20 minutes et une démonstration concrète d'un flux. */
export function DemoBand() {
  return (
    <Section tone="sand" aria-labelledby="demo-heading">
      <Container>
        <SectionHeading
          id="demo-heading"
          eyebrow="Échange gratuit · 20 minutes"
          title={
            <>
              Voyez-le tourner, <Accent>avant de décider.</Accent>
            </>
          }
          text="Un échange de 20 min, en visio, sur votre métier : nous vous montrons les relances et suivis automatisés en direct et nous répondons à vos questions."
          align="center"
        />
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <BookingButton className="max-sm:w-full" />
          <a href="#exemples" className="link-arrow min-h-[46px] text-[15px]">
            Voir les exemples
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <BookingNotice className="mx-auto max-w-[56ch] text-center" />
        <ul className="mx-auto mt-7 flex max-w-[620px] flex-wrap justify-center gap-2" aria-label="Démos possibles">
          {DEMO_NICHES.map((niche) => (
            <li key={niche} className="badge bg-paper/70 text-[12.5px] text-ink">
              {niche}
            </li>
          ))}
        </ul>
        <DemoComposition />
      </Container>
    </Section>
  )
}

/* ─── Méthode ─────────────────────────────────────── */
export function Method({ tone = "cream" }: { tone?: "cream" | "paper" }) {
  return (
    <Section id="methode" tone={tone} aria-labelledby="methode-heading">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="methode-heading"
            eyebrow="La méthode"
            title={
              <>
                Diagnostiquer <Accent>avant de prescrire.</Accent>
              </>
            }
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

/* ─── Confiance ───────────────────────────────────── */
export function Trust({ tone = "paper" }: { tone?: "cream" | "paper" }) {
  return (
    <Section tone={tone} aria-labelledby="trust-heading">
      <Container>
        <SectionHeading
          id="trust-heading"
          eyebrow="Confiance"
          title={
            <>
              Vos outils restent <Accent>les vôtres.</Accent>
            </>
          }
          text="Votre automatisation est hébergée en Europe, chez nous ou chez vous : c'est vous qui choisissez."
        />
        <TrustHosting />
      </Container>
    </Section>
  )
}

/* ─── Tarifs ──────────────────────────────────────── */
/** Carte d'une formule. La formule d'entrée (échange découverte) porte un filet bordeaux et le bouton de réservation. */
export function PlanCard({ plan, className }: { plan: Plan; className?: string }) {
  return (
    <div
      className={cn(
        "card relative flex w-full flex-col p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-2 hover:shadow-md sm:p-7",
        plan.featured && "border-brand/40 shadow-md hover:border-brand/60",
        className
      )}
    >
      {plan.featured && <span className="absolute inset-x-0 top-0 h-[3px] rounded-t-md bg-brand" aria-hidden="true" />}
      <div className="flex items-center justify-between gap-3">
        <PricingIcon name={plan.icon} />
        {plan.featured && <span className="badge border-brand/30 text-brand">Pour commencer</span>}
      </div>
      <h3 className="type-feature mt-6 text-ink">{plan.name}</h3>
      <p className="mt-3 whitespace-nowrap font-display text-[34px] font-bold leading-none tracking-[-0.035em] text-ink">{plan.price}</p>
      <p className="mt-2 text-[14px] text-ink-3">{plan.unit}</p>
      <p className="mt-5 text-[15px] leading-[1.6] text-ink-2">{plan.text}</p>
      <ul className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5">
        {plan.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-ink">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-2 pt-7">
        {plan.featured && <BookingButton className="w-full">Réserver un échange</BookingButton>}
        <Link href={plan.href} className={cn("w-full", plan.featured ? "btn text-ink hover:text-brand" : "btn-secondary")}>
          Voir le détail
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export function Pricing({ tone = "paper" }: { tone?: "cream" | "paper" }) {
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
        <ul className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING.map((plan, i) => (
            <li key={plan.name} className="flex" data-animate="" data-delay={String(Math.min(i, 3) * 100)}>
              <PlanCard plan={plan} />
            </li>
          ))}
        </ul>
        <SourceCaption className="mx-auto mt-6 max-w-[80ch] text-center">
          Prix indicatifs, TVA non applicable (art. 293 B du CGI). Le devis final dépend du nombre de tâches et des outils à connecter.
        </SourceCaption>
        <BookingNotice className="mx-auto max-w-[56ch] text-center" />

        {/* Offre secondaire, volontairement discrète */}
        <div className="mx-auto mt-10 flex max-w-[820px] flex-col items-start gap-4 rounded-md border border-dashed border-line-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-start gap-3 text-[15px] leading-[1.55] text-ink-2 sm:items-center">
            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-ink-3 sm:mt-0" strokeWidth={1.75} aria-hidden="true" />
            <span>
              <span className="font-semibold text-ink">Besoin aussi d&apos;un site internet ?</span> Nous réalisons des sites vitrines
              sobres et rapides, reliés à vos automatisations. Sur devis.
            </span>
          </p>
          <ContactButton className="link-arrow shrink-0 text-[14px]">
            Nous écrire
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ContactButton>
        </div>
      </Container>
    </Section>
  )
}

/* ─── Fondateur ──────────────────────────────────── */
export function Founder() {
  return (
    <Section id="fondateur" tone="paper" bordered aria-labelledby="fondateur-heading">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[380px] lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand">
              <Image
                src={FOUNDER.photo}
                alt={`Portrait de ${FOUNDER.name}`}
                fill
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-[50%_20%] grayscale"
              />
            </div>
            <span className="absolute -bottom-4 -right-4 hidden h-24 w-24 place-items-center rounded-lg border border-line bg-paper lg:grid" aria-hidden="true">
              <MobemMark className="h-11 w-11 text-brand" />
            </span>
          </div>
          <div>
            <Eyebrow accent>Le fondateur</Eyebrow>
            <h2 id="fondateur-heading" className="type-section mt-4 text-ink">
              {FOUNDER.name}
            </h2>
            <p className="mt-2 text-[16px] font-medium text-ink-2">{FOUNDER.role}</p>
            {FOUNDER.bio.map((p) => (
              <p key={p} className="type-lead mt-6 max-w-[56ch] text-ink-2">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${FOUNDER.email}`} className="btn-secondary max-sm:w-full max-sm:whitespace-normal">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {FOUNDER.email}
              </a>
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary max-sm:w-full" aria-label={`LinkedIn de ${FOUNDER.name}`}>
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
  tone = "cream",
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
          <div className="mt-8 hidden border-t border-line pt-6 lg:block">
            <p className="text-[15px] text-ink-2">Une autre question ?</p>
            <ContactButton className="link-arrow mt-2 text-[15px]">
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
