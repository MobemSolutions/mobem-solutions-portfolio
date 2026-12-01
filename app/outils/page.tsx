import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Section, SectionHeading } from "@/components/home/primitives"
import { ClosingBand } from "@/components/home/closing-band"
import { TOOL_PAGES } from "@/lib/tools-content"
import { ToolMark } from "@/components/resources/tool-mark"
import { cn } from "@/lib/utils"

const URL = "https://mobem-solutions.com/outils"

export const metadata: Metadata = {
  title: "Outils compatibles : Google Workspace, Microsoft 365, Pennylane, Sellsy, Notion | Mobem Solutions",
  description:
    "Nous automatisons vos tâches administratives sur les outils que vous utilisez déjà : Google Workspace, Microsoft 365, Pennylane, Sellsy, Notion et votre logiciel métier.",
  alternates: { canonical: URL },
  openGraph: { title: "Outils compatibles | Mobem Solutions", description: "Vos tâches automatisées sur les outils que vous utilisez déjà.", url: URL },
}

export default function OutilsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="bg-cream pb-6 pt-28 sm:pt-36 lg:pt-40" aria-labelledby="outils-page-heading">
          <Container>
            <SectionHeading
              as="h1"
              id="outils-page-heading"
              eyebrow="Outils compatibles"
              title="Sur les outils que vous utilisez déjà"
              text="Pas de nouveau logiciel à apprendre. L'automatisation se branche sur votre messagerie, vos tableaux, votre stockage et votre logiciel métier."
            />
          </Container>
        </section>

        <Section tone="cream" className="!pt-10">
          <Container>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {TOOL_PAGES.map((t) => (
                <li key={t.slug} className={cn("card-link relative flex flex-col rounded-lg p-6 sm:p-8", t.tone)}>
                  <ToolMark tool={t} />
                  <p className="mt-5 text-[13px] font-semibold text-ink/65">{t.kind}</p>
                  <h2 className="mt-2 font-display text-[26px] font-[450] leading-tight text-ink">
                    <Link href={`/outils/${t.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {t.name}
                    </Link>
                  </h2>
                  <ul className="mt-4 flex flex-col gap-1.5 text-[14.5px] text-ink/80">
                    {t.uses.slice(0, 3).map((u) => (
                      <li key={u.title}>· {u.title}</li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-semibold text-ink">
                    Voir le détail
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </li>
              ))}
              <li className="flex flex-col rounded-lg border border-dashed border-line-2 p-6 sm:p-8">
                <p className="text-[13px] font-semibold text-ink-3">Et les autres</p>
                <h2 className="mt-2 font-display text-[26px] font-[450] leading-tight text-ink">Votre logiciel métier</h2>
                <p className="mt-4 text-[14.5px] leading-[1.6] text-ink-2">
                  Logiciel de gestion de formation, outil de cabinet de courtage, logiciel de production comptable : s&apos;il propose une API, un export ou des
                  e-mails réguliers, il y a presque toujours un point d&apos;entrée. Nous le vérifions pendant le premier échange.
                </p>
              </li>
            </ul>
            <p className="type-caption mt-6 text-ink-3">
              Les noms cités sont des marques de leurs éditeurs respectifs. Mobem Solutions n&apos;est ni partenaire ni affiliée à ces éditeurs.
            </p>
          </Container>
        </Section>

        <ClosingBand />
      </main>
      <Footer />
    </>
  )
}
