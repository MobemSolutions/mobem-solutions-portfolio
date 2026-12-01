import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = "Sur les outils que vous utilisez déjà"

export default function Image() {
  return ogImage({ eyebrow: "Outils compatibles", title: "Sur les outils que vous utilisez déjà", footer: "Google Workspace, Microsoft 365, Pennylane, Sellsy, Notion", tone: "sky" })
}
