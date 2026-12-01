import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Un studio d’automatisation près de Nantes"

export default function Image() {
  return ogImage({ eyebrow: "À propos", title: "Un studio d’automatisation près de Nantes", tone: "butter" })
}
