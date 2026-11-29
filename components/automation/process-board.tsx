import { Check, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Trade } from "@/lib/automation-content"
import { MobemMark } from "@/components/ui/mobem-logo"
import { StatusSwap } from "@/components/home/hero-demo"
import { FlowDiagram } from "@/components/automation/flow-demo"

/**
 * Interface de démonstration d'un métier : la frise du processus, le tableau de suivi dont les lignes
 * passent d'« À traiter » à leur état final, le document produit et la notification de fin.
 * Données fictives, signalées sous l'interface.
 */
export function ProcessBoard({
  trade,
  className,
  compact,
  showFlow = true,
}: {
  trade: Trade
  className?: string
  /** Version courte : trois lignes, sans document ni notification */
  compact?: boolean
  showFlow?: boolean
}) {
  const { board } = trade
  const rows = compact ? board.rows.slice(0, 3) : board.rows
  return (
    <figure className={cn("relative", className)}>
      <div className="relative" aria-hidden="true">
        <div className="ui-window">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <span className="flex min-w-0 items-start gap-2 sm:items-center">
              <MobemMark className="mt-0.5 h-4 w-4 shrink-0 text-brand sm:mt-0" />
              <span className="min-w-0">
                <span className="block truncate font-display text-[14px] font-bold tracking-[-0.01em] text-ink">{board.title}</span>
                <span className="type-data block text-ink-3 sm:hidden">{board.subtitle}</span>
              </span>
            </span>
            <span className="type-data shrink-0 text-ink-3 max-sm:hidden">{board.subtitle}</span>
          </div>

          {showFlow && (
            <div className="border-b border-line bg-cream/60 px-3 pb-3 pt-4 sm:px-5">
              <FlowDiagram nodes={trade.flow} mini />
            </div>
          )}

          <ul>
            {rows.map((row, i) => {
              const d = `${0.9 + i * 1.1}s`
              return (
                <li
                  key={row.who}
                  className="demo-row flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 sm:px-5"
                  style={{ "--d": d } as React.CSSProperties}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold text-ink">{row.who}</span>
                    <span className="block truncate text-[12px] text-ink-3">{row.what}</span>
                  </span>
                  <StatusSwap done={row.done} delay={d} />
                </li>
              )
            })}
          </ul>
        </div>

        {!compact && (
          <>
            <div
              className="demo-pop card absolute -right-2 -top-9 hidden w-[220px] p-3 shadow-lg sm:block lg:-right-5"
              style={{ "--d": "1.4s" } as React.CSSProperties}
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-brand-tint text-brand">
                  <FileText className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-semibold text-ink">{board.doc.name}</span>
                  <span className="block text-[11px] text-ink-3">{board.doc.meta}</span>
                </span>
              </div>
            </div>
            <div
              className="demo-pop card relative z-10 -mt-4 ml-4 flex w-fit max-w-[calc(100%-32px)] items-center gap-3 p-3 pr-4 shadow-lg sm:ml-6"
              style={{ "--d": "4.6s" } as React.CSSProperties}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span className="text-balance text-[13px] font-semibold text-ink">{board.notice}</span>
            </div>
          </>
        )}
      </div>
      <figcaption className={cn("type-caption text-ink-3", compact ? "mt-3" : "mt-4")}>
        <span className="sr-only">
          {trade.flow.map((n) => n.label).join(", puis ")}.{" "}
        </span>
        Exemple illustratif, données fictives.
      </figcaption>
    </figure>
  )
}
