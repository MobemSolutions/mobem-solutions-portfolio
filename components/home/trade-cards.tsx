import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TRADES, type Trade } from "@/lib/automation-content"
import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/utils"

/** Gain type d'un métier : après, au lieu d'avant. */
export function BeforeAfterFigure({ trade, size = "md" }: { trade: Trade; size?: "md" | "lg" }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
      <span className={cn("font-display font-[420] leading-none tracking-[-0.03em] text-brand", size === "lg" ? "text-[44px]" : "text-[32px]")}>
        {trade.beforeAfter.after}
      </span>
      <span className="text-[14px] text-ink-2">
        au lieu de {trade.beforeAfter.before} <span className="text-ink-3">· exemple type</span>
      </span>
    </p>
  )
}

const TONES = ["bg-butter", "bg-lavender", "bg-peach"]

/**
 * Métiers : une rangée de cartes qu'on fait défiler, chacune avec sa photo sur un aplat coloré,
 * son métier, ses tâches en pastilles et son gain type. La dernière carte s'adresse aux autres TPE-PME.
 */
export function TradeCards() {
  const trades = [...TRADES].sort((a, b) => Number(!!b.priority) - Number(!!a.priority))
  return (
    <ul
      className="scrollbar-none mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:mt-14 scroll-px-5 sm:scroll-px-8 lg:px-[max(2rem,calc(50vw_-_568px))] lg:scroll-px-[max(2rem,calc(50vw_-_568px))]"
      aria-label="Exemples par métier"
    >
      {trades.map((trade, i) => (
        <li key={trade.slug} className="w-[84vw] max-w-[400px] shrink-0 snap-start sm:w-[380px]">
          <Link href={trade.href} className="group flex h-full flex-col">
            <div className={cn("rounded-lg p-5", TONES[i % TONES.length])}>
              <Photo
                src={trade.photo.src}
                alt={trade.photo.alt}
                ratio="aspect-[4/3]"
                sizes="400px"
                className="rounded-[16px]"
                imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col px-1 pt-5">
              <p className="text-[14px] font-semibold text-ink-3">{trade.audience}</p>
              <h3 className="type-h3 mt-2 text-ink transition-colors group-hover:text-brand">{trade.headline}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {trade.tasks.map((t) => (
                  <li key={t.title} className="rounded-full bg-sand px-3 py-1 text-[12.5px] font-medium text-ink-2">
                    {t.title}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <BeforeAfterFigure trade={trade} />
              </div>
            </div>
          </Link>
        </li>
      ))}
      <li className="w-[84vw] max-w-[400px] shrink-0 snap-start sm:w-[380px]">
        <div className="flex h-full flex-col justify-between rounded-lg bg-sage p-8">
          <div>
            <p className="text-[14px] font-semibold text-ink/70">Votre métier n&apos;est pas listé ?</p>
            <h3 className="type-h3 mt-3 text-ink">TPE et PME de 2 à 50 personnes</h3>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-ink/75">
              Relances de factures, devis à suivre, mails à trier, documents à classer : la méthode est la même.
            </p>
          </div>
          <Link href="/#echange" className="link-arrow mt-8 text-[15px]">
            Voir si c&apos;est automatisable chez moi
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </li>
    </ul>
  )
}
