import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MapPin, Video, Handshake } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading, FaqList, Eyebrow } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { MethodSteps } from "@/components/home/method-steps"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { Illustration } from "@/components/ui/photo"
import { TRADES, PRICING } from "@/lib/automation-content"
import { cn } from "@/lib/utils"
import { plain } from "@/lib/rich"

const BASE = "https://mobem-solutions.com"
const URL = `${BASE}/automatisation-nantes`
const AREA = ["Nantes", "Saint-Nazaire", "Rezé", "Saint-Herblain", "Pornic", "Pays de Retz", "Ancenis", "Châteaubriant", "La Baule", "Clisson"]

const FAQ = [
  {
    question: "Faut-il se rencontrer en personne ?",
    answer:
      "Non. Le premier échange se fait en visio, en 20 minutes, et la plupart des projets avancent très bien à distance. Si vous êtes en Loire-Atlantique et préférez une rencontre, dites-le au moment de réserver.",
  },
  {
    question: "Travaillez-vous seulement avec des entreprises nantaises ?",
    answer: "Non, nous travaillons partout en France. Mais nous sommes installés en Loire-Atlantique, et les entreprises de la région sont naturellement les plus proches.",
  },
  {
    question: "Quelles entreprises accompagnez-vous ?",
    answer:
      "Des TPE et PME de 2 à 50 personnes, en particulier les organismes de formation, les cabinets de courtage en assurance et les cabinets comptables. Pour les autres métiers, la méthode est la même.",
  },
  {
    question: "Où sont hébergées les automatisations ?",
    answer: "En Europe, chez nous ou chez vous, au choix. Vos outils et vos données restent les vôtres.",
  },
]

export const metadata: Metadata = {
  title: "Automatisation des tâches administratives à Nantes et en Loire-Atlantique | Mobem Solutions",
  description:
    "Studio d'automatisation installé en Loire-Atlantique, près de Nantes : relances, documents, preuves Qualiopi et suivi administratif automatisés pour les TPE et PME.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Automatisation administrative à Nantes | Mobem Solutions",
    description: "Relances, documents et suivi administratif automatisés pour les TPE et PME de Loire-Atlantique.",
    url: URL,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${BASE}/#localbusiness`,
      name: "Mobem Solutions",
      url: BASE,
      image: `${BASE}/logo.png`,
      email: "contact@mobem-solutions.com",
      description: "Automatisation des tâches administratives pour les TPE et PME de Nantes et de Loire-Atlantique.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "10 rue Mondésir",
        addressLocality: "Pornic",
        addressRegion: "Pays de la Loire",
        postalCode: "44210",
        addressCountry: "FR",
      },
      areaServed: [
        ...AREA.filter((a) => a !== "Pays de Retz").map((name) => ({ "@type": "City", name })),
        { "@type": "AdministrativeArea", name: "Loire-Atlantique" },
        { "@type": "Country", name: "France" },
      ],
      priceRange: "€€",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: BASE },
        { "@type": "ListItem", position: 2, name: "Automatisation à Nantes", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plain(f.answer) } })),
    },
  ],
}

const POINTS = [
  { Icon: MapPin, title: "Installés en Loire-Atlantique", text: "À Pornic, à moins d'une heure de Nantes. Nous connaissons le tissu de TPE et PME de la région." },
  { Icon: Video, title: "Un premier échange en visio", text: "20 minutes pour passer en revue vos tâches répétitives, avec une démo sur votre métier." },
  { Icon: Handshake, title: "Un seul interlocuteur", text: "De l'analyse à la maintenance, la même personne conçoit, met en service et suit vos automatisations." },
]

export default function NantesPage() {
  const pilot = PRICING.find((p) => p.slug === "pilote")
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40" aria-labelledby="nantes-heading">
          <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 [&>*]:min-w-0">
            <div>
              <Eyebrow accent>Nantes · Loire-Atlantique</Eyebrow>
              <h1 id="nantes-heading" className="type-title mt-5 max-w-[20ch] text-ink text-balance">
                Automatisation des tâches administratives à Nantes et en Loire-Atlantique
              </h1>
              <p className="type-lead mt-6 max-w-[56ch] text-ink-2">
                Relances, documents à classer, preuves Qualiopi, pièces manquantes : nous automatisons ce qui se répète dans votre semaine, sur vos propres outils.
                Un studio installé dans la région, pour les TPE et PME de 2 à 50 personnes.
              </p>
              <div className="mt-8 max-w-[440px]">
                <BookingButton>
                  Réserver un échange de 20 min
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </BookingButton>
                <BookingNotice />
              </div>
            </div>
            <Illustration name="diagnostiquer-2" priority className="mx-auto w-full max-w-[420px] max-lg:max-w-[260px]" sizes="420px" />
          </Container>
        </section>

        <Section tone="paper" tight aria-label="Pourquoi un studio local">
          <Container>
            <ul className="grid gap-4 md:grid-cols-3">
              {POINTS.map(({ Icon, title, text }, i) => (
                <li key={title} className={cn("rounded-lg p-6 sm:p-8", ["bg-butter", "bg-lavender", "bg-sage"][i])}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-paper text-brand" aria-hidden="true">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h2 className="type-h3 mt-5 text-ink">{title}</h2>
                  <p className="mt-2 text-[15.5px] leading-[1.65] text-ink/80">{text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section tone="cream" aria-labelledby="nantes-metiers-heading">
          <Container>
            <SectionHeading
              id="nantes-metiers-heading"
              eyebrow="Métiers"
              title="Les entreprises nantaises que nous accompagnons"
              text="Trois métiers où les mêmes tâches reviennent chaque semaine, et toutes les TPE et PME qui veulent récupérer du temps."
            />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {TRADES.map((t) => (
                <li key={t.slug} className="card-link relative flex flex-col rounded-lg bg-paper p-6 ring-1 ring-ink/5 sm:p-8">
                  <h3 className="type-h3 text-ink">
                    <Link href={t.href} className="after:absolute after:inset-0 after:content-['']">
                      {t.navLabel}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{t.menuText}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-ink">
                    Voir les automatisations
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        <Section tone="paper" aria-labelledby="nantes-methode-heading">
          <Container>
            <SectionHeading id="nantes-methode-heading" eyebrow="Méthode" title="Comment nous travaillons" />
            <MethodSteps />
            {pilot && (
              <p className="mt-10 max-w-[70ch] text-[16px] leading-[1.7] text-ink-2">
                Le premier échange est gratuit. Ensuite, un{" "}
                <Link href={pilot.href} className="font-semibold text-ink underline underline-offset-2 hover:text-brand">
                  pilote sur une seule tâche
                </Link>{" "}
                permet de mesurer le gain avant d&apos;aller plus loin. Toutes les formules sont sur la page{" "}
                <Link href="/#tarifs" className="font-semibold text-ink underline underline-offset-2 hover:text-brand">
                  tarifs
                </Link>
                .
              </p>
            )}
          </Container>
        </Section>

        <Section tone="cream" aria-labelledby="nantes-zone-heading">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="nantes-zone-heading" className="type-section text-ink">
                Zone d&apos;intervention
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-ink-2">
                Nantes et toute la Loire-Atlantique, et plus largement la France entière à distance.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {AREA.map((a) => (
                  <li key={a} className="rounded-full bg-paper px-4 py-2 text-[14px] font-semibold text-ink ring-1 ring-ink/10">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="type-section text-ink">Questions fréquentes</h2>
              <FaqList items={FAQ} className="mt-6" />
            </div>
          </Container>
        </Section>

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
