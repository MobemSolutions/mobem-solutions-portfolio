import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"
import { getTrade } from "@/lib/automation-content"
import { ARTICLES, getArticle, readingTime } from "@/lib/articles"

const TONES = { "organismes-de-formation": "butter", "courtiers-assurance": "lavender", "cabinets-comptables": "sage" } as const

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Guide pratique Mobem Solutions"

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug)!
  return ogImage({
    eyebrow: `Guide · ${getTrade(a.trade)?.navLabel}`,
    title: a.title,
    footer: `${readingTime(a)} min de lecture`,
    tone: TONES[a.trade],
  })
}
