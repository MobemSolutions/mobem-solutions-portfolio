import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

// Images de partage (Open Graph) générées au build : titre de la page, label, logo, aplats pastel.
export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = "image/png"

const C = { cream: "#fbf7f0", ink: "#2b211a", ink2: "#5f5348", brand: "#b91e2b", butter: "#f7e4a6", peach: "#f6cdb7", lavender: "#ddd6f6", sage: "#d2e3c8", sky: "#cfe3f2" }
export type OgTone = "butter" | "peach" | "lavender" | "sage" | "sky"


export async function ogImage({ eyebrow, title, footer, tone = "butter" }: { eyebrow: string; title: string; footer?: string; tone?: OgTone }) {
  const [fraunces, inter500, inter600, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets", "og", "fraunces-latin-400-normal.woff")),
    readFile(join(process.cwd(), "assets", "og", "inter-latin-500-normal.woff")),
    readFile(join(process.cwd(), "assets", "og", "inter-latin-600-normal.woff")),
    readFile(join(process.cwd(), "public", "brand", "mobem-logo-horizontal-couleur.svg")),
  ])
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`
  // Le titre rétrécit avec sa longueur pour tenir sur trois lignes au plus
  const size = title.length > 90 ? 52 : title.length > 60 ? 60 : 70
  const accent = C[tone]
  const second = tone === "lavender" ? C.peach : C.lavender

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.cream, position: "relative", fontFamily: "Inter" }}>
        {/* Aplats pastel, à droite */}
        <div style={{ position: "absolute", right: -140, top: -120, width: 520, height: 520, borderRadius: 999, background: accent, display: "flex" }} />
        <div style={{ position: "absolute", right: 90, bottom: -210, width: 330, height: 330, borderRadius: 999, background: second, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 60px", width: "100%", height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={206} height={40} alt="" />
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", maxWidth: 900 }}>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 600, color: C.brand }}>{eyebrow}</div>
            <div style={{ display: "flex", marginTop: 18, fontFamily: "Fraunces", fontSize: size, lineHeight: 1.06, letterSpacing: "-0.02em", color: C.ink }}>{title}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 40, fontSize: 24, fontWeight: 500, color: C.ink2 }}>
            <span>{footer ?? "Automatisation des tâches administratives"}</span>
            <span style={{ fontWeight: 600, color: C.ink }}>mobem-solutions.com</span>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 400, style: "normal" },
        { name: "Inter", data: inter500, weight: 500, style: "normal" },
        { name: "Inter", data: inter600, weight: 600, style: "normal" },
      ],
    }
  )
}
