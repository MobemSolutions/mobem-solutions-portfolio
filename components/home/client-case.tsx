import Image from "next/image"
import { ArrowUpRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Container, Eyebrow } from "@/components/home/primitives"

/* ─── Réalisation client : Club Alpin Français de Chamrousse ───
   Témoignage validé par le client : à reprendre mot pour mot, ne pas reformuler. */
export const CAF_CASE = {
  client: "Club Alpin Français de Chamrousse",
  context: "Association affiliée à la FFCAM, Isère",
  url: "https://clubalpinfrancaisdechamrousse.fr",
  urlLabel: "clubalpinfrancaisdechamrousse.fr",
  quote:
    "Cette année, nous avons fait appel à Arnaud, un ancien adhérent du club. Quand j'ai appris qu'il réalisait des sites internet, je lui ai tout de suite dit banco ! Notre ancien site, fourni par la fédération, était vieillissant et peu convivial. Arnaud nous a conçu un site moderne et m'a formé à son fonctionnement : je peux désormais modifier les pages, ajouter des articles et créer des rubriques en toute autonomie, sans avoir à le solliciter à chaque fois. Pour faire simple : je recommande Arnaud à tous les clubs et organismes qui souhaitent créer leur site internet.",
  quoteShort:
    "Notre ancien site était vieillissant et peu convivial. Arnaud nous a créé un site moderne et m'a formé pour que je puisse publier en toute autonomie. Je le recommande à tous les clubs et organismes.",
  author: "Hervé Bellissent",
  role: "Président du Club Alpin Français de Chamrousse",
  need: "Remplacer l'ancien site fourni par la fédération, vieillissant et difficile à mettre à jour, par un site moderne que le bureau gère seul.",
  done: [
    "Refonte complète et direction artistique sur mesure",
    "Espace d'administration : pages, articles, bénévoles, documents, vidéos et photothèque",
    "Agenda des sorties FFCAM synchronisé",
    "Formulaire « Racontez votre sortie » qui crée un brouillon d'article avec photos",
    "Newsletter automatique à chaque nouvel article",
    "Actualités programmables, formulaires protégés contre le spam",
    "Formation du président",
  ],
  stack: ["Astro", "Sanity", "Cloudflare Pages", "Brevo", "Cloudflare Turnstile"],
}

const DIR = "/clients/caf-chamrousse"

function Logos({ white, className }: { white?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <Image
        src={`${DIR}/${white ? "logo-caf-chamrousse-blanc" : "logo-caf-chamrousse"}.png`}
        alt="Logo du Club Alpin Français de Chamrousse"
        width={371}
        height={360}
        className="h-12 w-auto sm:h-14"
      />
      {!white && (
        <>
          <span className="h-10 w-px bg-line-2" aria-hidden="true" />
          <Image src={`${DIR}/logo-ffcam-recadre.png`} alt="Logo de la FFCAM" width={545} height={188} className="h-9 w-auto sm:h-10" />
        </>
      )}
    </div>
  )
}

function Cite({ inverted }: { inverted?: boolean }) {
  return (
    <figcaption className="mt-6 text-[15px] leading-snug">
      <cite className={cn("not-italic font-semibold", inverted ? "text-white" : "text-ink")}>{CAF_CASE.author}</cite>
      <span className={cn("block", inverted ? "text-white/70" : "text-ink-3")}>{CAF_CASE.role}</span>
    </figcaption>
  )
}

function SiteLink({ inverted, className }: { inverted?: boolean; className?: string }) {
  return (
    <a
      href={CAF_CASE.url}
      target="_blank"
      rel="noopener"
      className={cn("link-arrow text-[15px]", inverted && "text-white", className)}
    >
      Voir le site du club
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}

/** Navigateur stylisé autour d'une capture. */
function BrowserFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] bg-paper shadow-md ring-1 ring-ink/10", className)}>
      <div className="flex items-center gap-1.5 border-b border-line bg-sand px-3 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-peach" />
        <span className="h-2.5 w-2.5 rounded-full bg-butter" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage" />
        <span className="ml-3 truncate rounded-full bg-paper px-3 py-0.5 text-[11px] text-ink-3">{CAF_CASE.urlLabel}</span>
      </div>
      <Image src={src} alt={alt} width={1600} height={1000} className="block h-auto w-full" />
    </div>
  )
}

function Phone({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[26px] border-[6px] border-ink bg-ink shadow-lg", className)}>
      <Image
        src={`${DIR}/capture-mobile.webp`}
        alt="Le site du club affiché sur mobile"
        width={520}
        height={1040}
        className="block h-auto w-full rounded-[20px]"
      />
    </div>
  )
}

/* ─── Variante A : capture + citation longue, côte à côte ─── */
export function ClientCaseA() {
  return (
    <section className="bg-paper py-[72px] sm:py-20 lg:py-[104px]" aria-labelledby="realisation-a">
      <Container>
        <Eyebrow>Réalisation · Site internet</Eyebrow>
        <h2 id="realisation-a" className="type-section mt-4 max-w-[22ch] text-balance text-ink">
          Un site que le club fait vivre <em className="text-brand">tout seul</em>.
        </h2>
        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="relative pb-10 pr-10 sm:pr-16">
            <BrowserFrame src={`${DIR}/capture-accueil.webp`} alt="Page d'accueil du site du Club Alpin Français de Chamrousse" />
            <Phone className="absolute bottom-0 right-0 w-[26%] min-w-[92px]" />
          </div>
          <figure>
            <Logos />
            <blockquote className="mt-7 text-[17px] leading-[1.7] text-ink-2 sm:text-[18px]">
              <p>« {CAF_CASE.quote} »</p>
            </blockquote>
            <Cite />
            <div className="mt-7 flex flex-wrap gap-2">
              {["Site moderne", "Administration autonome", "Agenda FFCAM", "Newsletter automatique"].map((t, i) => (
                <span key={t} className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-ink", ["bg-butter", "bg-lavender", "bg-peach", "bg-sage"][i])}>
                  {t}
                </span>
              ))}
            </div>
            <SiteLink className="mt-7" />
          </figure>
        </div>
      </Container>
    </section>
  )
}

/* ─── Variante B : grande citation sur fond aubergine, photo du club ─── */
export function ClientCaseB() {
  return (
    <section className="bg-cream px-3 py-6 sm:px-5 lg:py-10" aria-labelledby="realisation-b">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[32px] bg-plum py-[64px] text-white sm:py-20 lg:py-[96px]">
        <span className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lavender/25 blur-3xl" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-peach/20 blur-3xl" aria-hidden="true" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <figure>
            <Eyebrow className="text-white/70">Ils nous ont fait confiance</Eyebrow>
            <h2 id="realisation-b" className="sr-only">Témoignage du Club Alpin Français de Chamrousse</h2>
            <span className="mt-6 block font-display text-[88px] leading-[0.6] text-peach" aria-hidden="true">“</span>
            <blockquote className="font-display text-[26px] leading-[1.3] sm:text-[32px] lg:text-[36px]">
              <p>{CAF_CASE.quoteShort}</p>
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <Logos white className="shrink-0" />
              <Cite inverted />
            </div>
            <details className="mt-6 text-[15px] text-white/80">
              <summary className="cursor-pointer font-semibold text-white underline decoration-white/40 underline-offset-4">Lire le témoignage complet</summary>
              <blockquote className="mt-3 leading-[1.7]"><p>« {CAF_CASE.quote} »</p></blockquote>
            </details>
          </figure>
          <div className="relative">
            <Image
              src={`${DIR}/hero.webp`}
              alt="Une adhérente du club au sommet d'une arête, bras levés devant un glacier"
              width={1600}
              height={1200}
              className="aspect-[4/3] w-full rounded-[24px] object-cover"
            />
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-paper p-4 text-ink shadow-lg sm:left-auto sm:w-[290px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-3">Réalisé</p>
              <p className="mt-1 text-[14px] leading-snug">Site sur mesure, administration autonome, agenda FFCAM, newsletter automatique.</p>
              <SiteLink className="mt-2 text-[14px]" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}

/* ─── Variante C : étude de cas (besoin / réalisé / technique) + témoignage ─── */
export function ClientCaseC() {
  return (
    <section className="bg-cream py-[72px] sm:py-20 lg:py-[104px]" aria-labelledby="realisation-c">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Étude de cas</Eyebrow>
            <h2 id="realisation-c" className="type-section mt-4 max-w-[20ch] text-balance text-ink">
              Club Alpin Français de Chamrousse
            </h2>
            <p className="mt-3 text-[15px] text-ink-3">{CAF_CASE.context}</p>
          </div>
          <Logos />
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] bg-peach/60 p-3 sm:p-4">
          <BrowserFrame src={`${DIR}/capture-accueil.webp`} alt="Page d'accueil du site du Club Alpin Français de Chamrousse" />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.3fr_0.8fr]">
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-ink/5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand">Le besoin</p>
            <p className="mt-3 text-[16px] leading-[1.6] text-ink-2">{CAF_CASE.need}</p>
          </div>
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-ink/5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand">Ce qui a été réalisé</p>
            <ul className="mt-3 space-y-2">
              {CAF_CASE.done.map((d) => (
                <li key={d} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-ink/5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand">Technique</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CAF_CASE.stack.map((s) => (
                <li key={s} className="rounded-full bg-sand px-3 py-1 text-[13px] font-semibold text-ink">{s}</li>
              ))}
            </ul>
            <SiteLink className="mt-5" />
          </div>
        </div>

        <figure className="mt-5 rounded-2xl bg-lavender/50 p-7 sm:p-10">
          <blockquote className="font-display text-[20px] leading-[1.5] text-ink sm:text-[23px]">
            <p>« {CAF_CASE.quote} »</p>
          </blockquote>
          <Cite />
        </figure>
      </Container>
    </section>
  )
}

/** Données structurées : un avis client, sans note (aucune note n'a été donnée). */
export const CAF_REVIEW_JSONLD = {
  "@type": "Review",
  reviewBody: CAF_CASE.quote,
  author: { "@type": "Person", name: CAF_CASE.author, jobTitle: "Président" },
  publisher: { "@type": "Organization", name: CAF_CASE.client, url: CAF_CASE.url },
}
