import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Vos tâches, dans les mots de votre métier"

export default function Image() {
  return ogImage({ eyebrow: "Métiers", title: "Vos tâches, dans les mots de votre métier", tone: "peach" })
}
