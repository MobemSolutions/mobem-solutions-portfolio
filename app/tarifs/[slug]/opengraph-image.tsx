import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"
import { PRICING, getPlan } from "@/lib/automation-content"

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Formule Mobem Solutions"

export function generateStaticParams() {
  return PRICING.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlan((await params).slug)!
  return ogImage({ eyebrow: `Tarifs · ${p.name}`, title: p.tagline, footer: p.price, tone: "peach" })
}
