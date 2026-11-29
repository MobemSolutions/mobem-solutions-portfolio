import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Eyebrow } from "@/components/home/primitives"
import { cn } from "@/lib/utils"

export interface LegalSection {
  id: string
  title: string
  content: React.ReactNode
}

const LEGAL_PAGES = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgv", label: "CGV" },
  { href: "/confidentialite", label: "Confidentialité" },
]

interface LegalLayoutProps {
  current: string
  title: string
  intro: React.ReactNode
  updated: string
  sections: LegalSection[]
}

export function LegalLayout({ current, title, intro, updated, sections }: LegalLayoutProps) {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="border-b border-line bg-cream pb-12 pt-28 sm:pt-36 lg:pb-16 lg:pt-40" aria-labelledby="legal-heading">
          <Container>
            <Eyebrow accent>Informations légales</Eyebrow>
            <h1 id="legal-heading" className="type-display mt-5 text-ink">
              {title}
            </h1>
            <div className="type-lead mt-5 max-w-[64ch] text-ink-2">{intro}</div>
            <p className="type-data mt-5 text-ink-3">{updated}</p>
          </Container>
        </section>

        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 py-16 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20 lg:py-24">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Sommaire" className="flex flex-col gap-1">
              <p className="eyebrow mb-3 text-ink-3">Sommaire</p>
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`} className="rounded-sm px-2.5 py-1.5 text-[14px] text-ink-2 transition-colors hover:bg-paper hover:text-ink">
                  {i + 1}. {s.title}
                </a>
              ))}
            </nav>
            <nav aria-label="Autres pages légales" className="mt-8 flex flex-wrap gap-2">
              {LEGAL_PAGES.filter((p) => p.href !== current).map((p) => (
                <Link key={p.href} href={p.href} className="badge transition-colors hover:border-line-2 hover:text-ink">
                  {p.label}
                </Link>
              ))}
            </nav>
          </aside>

          <div className="legal-prose flex min-w-0 max-w-[72ch] flex-col gap-14">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28" aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`} className="type-h3 text-ink">
                  <span className="mr-2.5 text-brand">{i + 1}.</span>
                  {s.title}
                </h2>
                <div className="mt-5 flex flex-col gap-4">{s.content}</div>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}

/** Encadré blanc pour une fiche d'identité, un hébergeur, un sous-traitant… */
export function LegalCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("card p-5", className)}>{children}</div>
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function LegalTable({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <>
      {/* Mobile : une carte par ligne, chaque valeur précédée du nom de sa colonne */}
      <ul className="flex flex-col gap-3 sm:hidden">
        {rows.map((r, i) => (
          <li key={i} className="card p-4">
            <dl className="flex flex-col gap-2.5">
              {r.map((c, j) => (
                <div key={j}>
                  <dt className="eyebrow text-[11px] text-ink-3">{head[j]}</dt>
                  <dd className={cn("mt-0.5 text-[15px] leading-[1.5]", j === 0 ? "font-semibold text-ink" : "text-ink-2")}>{c}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <div className="card hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-[14px]">
          <thead className="bg-cream text-ink">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j} className={cn("px-4 py-3 align-top", j === 0 ? "text-ink" : "text-ink-2")}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
