import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Automatisation des tâches administratives à Nantes"

export default function Image() {
  return ogImage({ eyebrow: "Nantes · Loire-Atlantique", title: "Automatisation des tâches administratives à Nantes", footer: "Pour les TPE et PME de Loire-Atlantique", tone: "sage" })
}
