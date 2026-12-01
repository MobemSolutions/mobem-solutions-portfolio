import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og"
import { getTrade } from "@/lib/automation-content"

const trade = getTrade("organismes-de-formation")!
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = trade.headline

export default function Image() {
  return ogImage({ eyebrow: trade.navLabel, title: trade.headline, footer: trade.audience, tone: "butter" })
}
