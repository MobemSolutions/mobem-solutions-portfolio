import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MobemLogo } from "@/components/ui/mobem-logo"
import { getTrade } from "@/lib/automation-content"
import { CHECKLISTS, getChecklist } from "@/lib/checklists"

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
    <main className="mx-auto flex h-[296mm] w-[210mm] flex-col overflow-hidden bg-cream px-[16mm] py-[12mm] text-ink [print-color-adjust:exact]">
      <header className="flex items-center justify-between">
        <MobemLogo className="h-[26px]" />
        <span className="text-[11px] font-semibold text-ink-3">mobem-solutions.com</span>
      </header>
      <p className="eyebrow mt-[9mm] text-brand">Checklist · {trade.navLabel}</p>
      <h1 className="mt-3 max-w-[22ch] font-display text-[34px] font-[430] leading-[1.08] tracking-[-0.02em]">{c.title}</h1>
      <p className="mt-3 max-w-[60ch] text-[13.5px] leading-[1.55] text-ink-2">{c.subtitle} Cochez celles qui vous ressemblent : ce sont vos meilleures candidates.</p>

      <ol className="mt-[7mm] flex flex-col gap-[2.4mm]">
        {c.items.map((item, i) => (
          <li key={item.task} className="flex items-start gap-4 rounded-[14px] bg-paper px-4 py-[2.3mm] ring-1 ring-ink/5 [break-inside:avoid]">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-[15px] ${TONES[i % TONES.length]}`}>{i + 1}</span>
            <span className="flex-1">
              <span className="block text-[13.5px] font-semibold leading-[1.35]">{item.task}</span>
              <span className="mt-0.5 block text-[12px] leading-[1.45] text-ink-2">
                <span className="font-semibold text-ink/70">Le signe : </span>
                {item.sign}
              </span>
            </span>
            <span className="mt-1 h-5 w-5 shrink-0 rounded-[5px] border-2 border-ink/25" aria-hidden="true" />
          </li>
        ))}
      </ol>

      <footer className="mt-auto pt-[6mm]">
        <div className="flex items-center justify-between gap-6 rounded-[18px] bg-butter px-6 py-5">
          <div>
            <p className="font-display text-[19px] font-[450] leading-tight">Trois cases cochées ou plus ?</p>
            <p className="mt-1 text-[12.5px] leading-[1.5] text-ink/75">
              Réservez un échange gratuit de 20 minutes : nous passons vos tâches en revue et estimons le temps récupérable.
            </p>
          </div>
          <a href="https://mobem-solutions.com/#echange" className="shrink-0 rounded-full bg-brand px-5 py-2.5 text-[13px] font-semibold text-white">Réserver un échange</a>
        </div>
        <p className="mt-4 text-center text-[10.5px] text-ink-3">
          Mobem Solutions · Automatisation des tâches administratives · contact@mobem-solutions.com · Vos outils restent les vôtres. Hébergé en Europe.
        </p>
      </footer>
    </main>
  )
}
