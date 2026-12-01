import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MobemLogo } from "@/components/ui/mobem-logo"
import { getTrade } from "@/lib/automation-content"
import { CHECKLISTS, getChecklist } from "@/lib/checklists"
import { cn } from "@/lib/utils"

// Gabarit A4 imprimé en PDF par scripts/build-checklists.mjs. Non indexé.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export function generateStaticParams() {
  return CHECKLISTS.map((c) => ({ trade: c.trade }))
}

const TONES = ["bg-butter", "bg-peach", "bg-lavender", "bg-sage", "bg-sky"]

export default async function ChecklistPrint({ params }: { params: Promise<{ trade: string }> }) {
  const c = getChecklist((await params).trade)
  if (!c) notFound()
  const trade = getTrade(c.trade)!
  return (
    <main className="mx-auto flex h-[296mm] w-[210mm] flex-col overflow-hidden bg-cream px-[14mm] py-[11mm] text-ink [print-color-adjust:exact]">
      {/* En-tête : le grand 10 et le titre */}
      <header className="flex items-end justify-between">
        <p className="font-display text-[118px] font-[400] leading-[0.78] tracking-[-0.05em]">10</p>
        <div className="flex flex-col items-end gap-2 pb-1">
          <MobemLogo className="h-[24px]" />
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-brand">Checklist · {trade.navLabel}</span>
        </div>
      </header>
      <h1 className="mt-4 max-w-[24ch] font-display text-[29px] font-[430] leading-[1.1] tracking-[-0.015em]">{c.title.replace(/^10\s+/, "")}</h1>
      <p className="mt-2 max-w-[70ch] text-[12.5px] leading-[1.5] text-ink-2">{c.subtitle} Cochez celles qui vous ressemblent : ce sont vos meilleures candidates.</p>

      {/* Les dix tâches, en cartes de couleur */}
      <ol className="mt-[6mm] grid grid-cols-2 gap-[2.6mm]">
        {c.items.map((item, i) => (
          <li key={item.task} className={cn("flex flex-col rounded-[14px] px-4 py-[3mm] [break-inside:avoid]", TONES[i % TONES.length])}>
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-[19px] leading-none text-brand">{i + 1}</span>
              <span className="h-[18px] w-[18px] shrink-0 rounded-[5px] border-2 border-ink/35 bg-paper/70" aria-hidden="true" />
            </span>
            <span className="mt-1.5 text-[13px] font-semibold leading-[1.3]">{item.task}</span>
            <span className="mt-1 text-[11px] leading-[1.4] text-ink/70">
              <span className="font-semibold text-ink/80">Le signe : </span>
              {item.sign}
            </span>
          </li>
        ))}
      </ol>

      {/* Bandeau final */}
      <footer className="mt-auto pt-[6mm]">
        <div className="relative overflow-hidden rounded-[20px] bg-night px-7 py-6 text-white">
          <span className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-white/[0.06]" aria-hidden="true" />
          <span className="absolute -bottom-16 right-36 h-32 w-32 rounded-full bg-white/[0.04]" aria-hidden="true" />
          <div className="relative flex items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-butter font-display text-[26px] text-ink">3+</span>
              <div>
                <p className="font-display text-[22px] font-[430] leading-[1.15]">
                  Trois cases cochées <span className="italic text-butter">ou plus</span> ?
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-white/70">
                  Il y a du temps à récupérer. En 20 minutes de visio, nous passons vos tâches en revue et l&apos;estimons avec vous.
                </p>
              </div>
            </div>
            <a href="https://mobem-solutions.com/#echange" className="shrink-0 rounded-full bg-brand px-5 py-3 text-[13px] font-semibold text-white">
              Réserver 20 minutes →
            </a>
          </div>
        </div>
        <p className="mt-3 text-center text-[10px] text-ink-3">
          Mobem Solutions · mobem-solutions.com · contact@mobem-solutions.com · Vos outils restent les vôtres. Hébergé en Europe.
        </p>
      </footer>
    </main>
  )
}
