import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Server } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, FaqList, Eyebrow, SourceCaption } from "@/components/home/primitives"
import { ClientCase, CAF_REVIEW_JSONLD } from "@/components/home/client-case"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { ContactButton } from "@/components/contact-form"
import { WEB_PLANS, WEB_MAINTENANCE, WEB_AUDIENCES, WEB_STEPS, WEB_FAQ } from "@/lib/web-content"
import { plain } from "@/lib/rich"
import { cn } from "@/lib/utils"

const BASE = "https://mobem-solutions.com"
const URL = `${BASE}/sites-internet`

export const metadata: Metadata = {
  title: "Création de sites internet sur mesure, près de Nantes | Mobem Solutions",
  description:
    "Sites internet sur mesure pour les entreprises, les associations et les particuliers : site vitrine dès 1 200 €, site que vous modifiez vous-même, ou site relié à vos automatisations. Installé en Loire-Atlantique.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Sites internet sur mesure | Mobem Solutions",
    description: "Pour les entreprises, les associations et les particuliers : un site rapide, soigné, et que vous faites vivre vous-même.",
    url: URL,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Création de sites internet",
      serviceType: "Création de site internet",
      url: URL,
      provider: { "@id": `${BASE}/#localbusiness`, "@type": "ProfessionalService", name: "Mobem Solutions", url: BASE },
      areaServed: { "@type": "Country", name: "France" },
      audience: { "@type": "Audience", audienceType: "Entreprises, associations, organismes de formation et particuliers" },
      offers: [
        ...WEB_PLANS.map((p) => ({
          "@type": "Offer",
          name: p.name,
          description: p.forWho,
          priceSpecification: { "@type": "PriceSpecification", minPrice: Number(p.price.replace(/\D/g, "")), priceCurrency: "EUR" },
        })),
        {
          "@type": "Offer",
          name: WEB_MAINTENANCE.name,
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: 25, priceCurrency: "EUR", unitText: "MONTH" },
        },
      ],
      review: [CAF_REVIEW_JSONLD],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: BASE },
        { "@type": "ListItem", position: 2, name: "Sites internet", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: WEB_FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plain(f.answer) } })),
    },
  ],
}

export default function SitesInternetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main-content">
        {/* Introduction */}
        <section className="relative overflow-hidden bg-cream pb-16 pt-32 sm:pb-20 sm:pt-40" aria-labelledby="web-heading">
          <span className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-lavender/40 blur-3xl" aria-hidden="true" />
          <span className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-peach/40 blur-3xl" aria-hidden="true" />
          <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Eyebrow>Sites internet</Eyebrow>
              <h1 id="web-heading" className="type-display mt-4 max-w-[16ch] text-balance text-ink">
                Un site qui vous ressemble, <em className="text-brand">et que vous faites vivre</em>.
              </h1>
              <p className="type-lead mt-6 max-w-[54ch] text-ink-2">
                Mobem crée des sites internet <strong className="font-semibold text-ink">sur mesure</strong>, rapides et soignés, pour les{" "}
                <strong className="font-semibold text-ink">entreprises</strong>, les <strong className="font-semibold text-ink">associations</strong> et les{" "}
                <strong className="font-semibold text-ink">particuliers</strong>. Et parce que nous automatisons aussi les tâches administratives, votre site peut
                travailler pour vous.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ContactButton className="btn-primary max-sm:w-full">
                  Parler de mon site
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ContactButton>
                <a href="#formules" className="link-arrow min-h-[48px] justify-center text-[15px]">
                  Voir les formules
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-[18px] bg-paper shadow-lg ring-1 ring-ink/10">
                <Image
                  src="/clients/caf-chamrousse/og-partage.webp"
                  alt="Aperçu du site du Club Alpin Français de Chamrousse, réalisé par Mobem"
                  width={1200}
                  height={630}
                  priority
                  className="block h-auto w-full"
                />
              </div>
              <p className="mt-3 text-center text-[13px] text-ink-3">Réalisation : Club Alpin Français de Chamrousse</p>
            </div>
          </Container>
        </section>

        {/* Pour qui */}
        <Section tone="paper" aria-labelledby="pour-qui-heading">
          <Container>
            <SectionHeading id="pour-qui-heading" eyebrow="Pour qui" title="Pour tout le monde, vraiment." />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WEB_AUDIENCES.map((a) => (
                <li key={a.title} className={cn("rounded-2xl p-6", a.tone)}>
                  <p className="font-display text-[22px] leading-tight text-ink">{a.title}</p>
                  <p className="mt-2 text-[15px] leading-[1.55] text-ink-2">{a.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        {/* Formules */}
        <Section id="formules" tone="cream" aria-labelledby="formules-heading">
          <Container>
            <SectionHeading
              id="formules-heading"
              eyebrow="Formules"
              title="Des prix clairs, dès le départ."
              text="Chaque projet reçoit un devis détaillé avec un prix ferme. Les montants ci-dessous sont des points de départ."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {WEB_PLANS.map((p) => (
                <article
                  key={p.slug}
                  className={cn(
                    "flex flex-col overflow-hidden rounded-lg bg-paper shadow-sm ring-1 ring-ink/5",
                    p.featured && "ring-2 ring-brand"
                  )}
                  aria-labelledby={`plan-${p.slug}`}
                >
                  <div className={cn("p-6", p.tone)}>
                    <div className="flex items-start justify-between gap-2">
                      <h3 id={`plan-${p.slug}`} className="type-h3 text-ink">{p.name}</h3>
                      {p.featured && <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">Recommandé</span>}
                    </div>
                    <p className="mt-3 text-[13px] font-semibold text-ink-2">{p.unit}</p>
                    <p className="font-display text-[40px] leading-none text-ink">{p.price}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[15px] font-semibold leading-[1.5] text-ink">{p.forWho}</p>
                    <ul className="mt-4 space-y-2.5">
                      {p.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-4 rounded-lg bg-sand px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-3 text-[15px] leading-[1.55] text-ink-2">
                <Server className="mt-0.5 h-5 w-5 shrink-0 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <span className="font-semibold text-ink">{WEB_MAINTENANCE.name} :</span> {WEB_MAINTENANCE.unit}{" "}
                  <span className="font-semibold text-ink">{WEB_MAINTENANCE.price}</span>. {WEB_MAINTENANCE.text}
                </span>
              </p>
            </div>
            <SourceCaption className="mt-6">Prix nets, TVA non applicable (art. 293 B du CGI). Nom de domaine en sus, à votre nom.</SourceCaption>
          </Container>
        </Section>

        {/* Réalisation */}
        <ClientCase />

        {/* Méthode */}
        <Section tone="paper" aria-labelledby="web-methode-heading">
          <Container>
            <SectionHeading id="web-methode-heading" eyebrow="Comment ça se passe" title="Quatre étapes, sans surprise." />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WEB_STEPS.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-cream p-6 ring-1 ring-ink/5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-[15px] font-semibold text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-[17px] font-semibold text-ink">{s.title}</p>
                  <p className="mt-2 text-[15px] leading-[1.55] text-ink-2">{s.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        {/* Lien avec l'automatisation */}
        <section className="bg-cream px-3 py-6 sm:px-5 lg:py-10" aria-labelledby="relie-heading">
          <div className="mx-auto max-w-[1360px] rounded-[32px] bg-plum py-[64px] text-white sm:py-20">
            <Container className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <Eyebrow className="text-white/70">L&apos;autre métier de Mobem</Eyebrow>
                <h2 id="relie-heading" className="type-section mt-4 max-w-[22ch] text-balance text-white">
                  Un site qui ne s&apos;arrête pas au formulaire de contact.
                </h2>
                <p className="type-lead mt-5 max-w-[56ch] text-white/75">
                  Mobem automatise aussi les <strong className="font-semibold text-white">tâches administratives</strong> des TPE et PME : relances, documents, suivi. Une demande reçue sur votre site peut créer la fiche client, envoyer la confirmation et programmer la relance, toute seule.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <Link href="/" className="btn-light">
                  Découvrir l&apos;automatisation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Container>
          </div>
        </section>

        {/* FAQ */}
        <Section tone="cream" aria-labelledby="web-faq-heading">
          <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <SectionHeading id="web-faq-heading" eyebrow="Questions fréquentes" title="Ce qu'on nous demande souvent." />
            <FaqList items={WEB_FAQ} />
          </Container>
        </Section>

        {/* Appel à l'action */}
        <Section tone="paper" aria-labelledby="web-cta-heading">
          <Container className="text-center">
            <SectionHeading id="web-cta-heading" align="center" eyebrow="On en parle ?" title="Racontez-nous votre projet de site." text="Une réponse sous 24 heures ouvrées, avec les bonnes questions et une première idée de budget." />
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ContactButton className="btn-primary max-sm:w-full">
                Parler de mon site
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ContactButton>
              <BookingButton variant="secondary" className="max-sm:w-full">Réserver un échange de 20 min</BookingButton>
            </div>
            <BookingNotice className="mx-auto max-w-[56ch]" />
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
