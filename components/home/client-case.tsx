import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Container, Eyebrow } from "@/components/home/primitives"
import { ClientCaseGallery } from "@/components/home/client-case-gallery"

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

/* ─── Section « Réalisation » : capture du site + témoignage complet ─── */
export function ClientCase() {
  return (
    <section className="bg-cream py-[72px] sm:py-20 lg:py-[104px]" id="realisation" aria-labelledby="realisation-heading">
      <Container>
        <Eyebrow>Réalisation · Site internet</Eyebrow>
        <h2 id="realisation-heading" className="type-section mt-4 max-w-[22ch] text-balance text-ink">
          Un site que le club fait vivre <em className="text-brand">tout seul</em>.
        </h2>
        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <ClientCaseGallery dir={DIR} urlLabel={CAF_CASE.urlLabel} />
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
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <SiteLink />
              <Link href="/sites-internet" className="link-arrow text-[15px]">
                Notre offre de sites internet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </figure>
        </div>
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
