import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getTrade } from "@/lib/automation-content"
import { type Article, readingTime } from "@/lib/articles"
import { cn } from "@/lib/utils"

const TONE_BY_TRADE: Record<Article["trade"], string> = {
  "organismes-de-formation": "bg-butter",
  "courtiers-assurance": "bg-lavender",
  "cabinets-comptables": "bg-sage",
}

/** Carte d'article : métier, titre, chapeau, temps de lecture. Toute la carte est cliquable. */
export function ArticleCard({ article, className, headingLevel: H = "h3" }: { article: Article; className?: string; headingLevel?: "h2" | "h3" }) {
  const trade = getTrade(article.trade)
  return (
    <article className={cn("card-link group relative flex flex-col rounded-lg p-6 sm:p-8", TONE_BY_TRADE[article.trade], className)}>
      <p className="text-[13px] font-semibold text-ink/70">
        {trade?.navLabel} · {readingTime(article)} min de lecture
      </p>
      <H className="mt-3 font-display text-[21px] font-[450] leading-[1.2] tracking-[-0.01em] text-ink text-balance sm:text-[23px]">
        <Link href={`/ressources/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {article.title}
        </Link>
      </H>
      <p className="mt-3 line-clamp-3 text-[15px] leading-[1.6] text-ink/75">{article.description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-semibold text-ink">
        Lire l&apos;article
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </article>
  )
}
