import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { TRADES, type Trade } from "@/lib/automation-content"
import { Eyebrow, FlowLine } from "@/components/home/primitives"
import { Photo } from "@/components/ui/photo"

/** Gain type d'un métier : après, au lieu d'avant. */
export function BeforeAfterFigure({ trade, size = "md" }: { trade: Trade; size?: "md" | "lg" }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
      <span className={`font-display font-bold leading-none tracking-[-0.035em] text-brand ${size === "lg" ? "text-[40px]" : "text-[30px]"}`}>
        {trade.beforeAfter.after}
      </span>
      <span className="text-[14px] text-ink-2">
        au lieu de {trade.beforeAfter.before} <span className="text-ink-3">· exemple type</span>
      </span>
    </p>
  )
}

/**
 * Exemples par métier : les organismes de formation (cible prioritaire) en grande carte,
 * puis les deux autres métiers côte à côte. Chaque carte porte sa photo et le déroulé du processus, en texte.
 */
export function TradeCards() {
  const [featured, ...others] = [...TRADES].sort((a, b) => Number(!!b.priority) - Number(!!a.priority))
  return (
    <div className="mt-12 flex flex-col gap-4 lg:mt-14">
      <article className="card grid grid-cols-1 gap-8 p-4 sm:p-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:p-6 [&>*]:min-w-0" data-animate="">
        <Photo
          src={featured.photo.src}
          alt={featured.photo.alt}
          ratio="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px]"
          sizes="(min-width: 1024px) 560px, 100vw"
        />
        <div className="flex flex-col px-2 pb-2 sm:px-2 lg:py-6 lg:pr-6">
          <Eyebrow accent>{featured.eyebrow}</Eyebrow>
          <h3 className="type-section mt-3 max-w-[18ch] text-ink text-balance">{featured.headline}</h3>
          <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.65] text-ink-2">{featured.intro}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {featured.tasks.map((t) => (
              <li key={t.title} className="flex items-start gap-2.5 text-[14.5px] font-medium text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                {t.title}
              </li>
            ))}
          </ul>
          <FlowLine steps={featured.flow.map((n) => n.label)} className="mt-6" />
          <div className="mt-7 border-t border-line pt-6">
            <BeforeAfterFigure trade={featured} size="lg" />
          </div>
          <Link href={featured.href} className="btn-secondary mt-8 self-start max-sm:w-full max-sm:whitespace-normal">
            Voir la page {featured.navLabel.toLowerCase()}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>

      <div className="grid gap-4 md:grid-cols-2">
        {others.map((trade, i) => (
          <Link
            key={trade.slug}
            href={trade.href}
            className="card-link group flex flex-col p-4 sm:p-5"
            data-animate=""
            data-delay={String((i + 1) * 100)}
          >
            <div className="overflow-hidden rounded-lg">
              <Photo
                src={trade.photo.src}
                alt={trade.photo.alt}
                ratio="aspect-[16/9]"
                sizes="(min-width: 768px) 560px, 100vw"
                imgClassName="photo-zoom"
              />
            </div>
            <div className="flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3">
              <Eyebrow>{trade.eyebrow}</Eyebrow>
              <h3 className="type-h3 mt-2 max-w-[22ch] text-ink text-balance">{trade.headline}</h3>
              <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-ink-2">{trade.intro}</p>
              <FlowLine steps={trade.flow.map((n) => n.label)} className="mt-5 text-[13.5px]" />
              <div className="mt-auto pt-7">
                <div className="flex flex-col gap-5 border-t border-line pt-6">
                  <BeforeAfterFigure trade={trade} />
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink transition-colors group-hover:text-brand">
                    Voir le détail
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
