import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"
import { TOOL_PAGES, getToolPage } from "@/lib/tools-content"

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Outil compatible Mobem Solutions"

export function generateStaticParams() {
  return TOOL_PAGES.map((t) => ({ slug: t.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = getToolPage((await params).slug)!
  return ogImage({
    eyebrow: `Outils compatibles · ${t.name}`,
    title: `Automatiser vos tâches administratives avec ${t.name}`,
    footer: t.kind,
    tone: t.tone.replace("bg-", "") as "butter" | "peach" | "lavender" | "sage" | "sky",
  })
}
