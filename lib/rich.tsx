import { Fragment } from "react"

/**
 * Mise en valeur légère dans les textes du site :
 *   **gras**  ·  *italique*  ·  ==surligné (feutre)==  ·  __souligné__
 * <Rich text="…" /> pour l'affichage ; plain() pour les métadonnées, les données structurées et les e-mails.
 */
const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|__[^_]+__|\*[^*\s][^*]*\*)/g

export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>
        if (p.startsWith("==") && p.endsWith("==")) return <mark key={i} className="hl">{p.slice(2, -2)}</mark>
        if (p.startsWith("__") && p.endsWith("__")) return <span key={i} className="ul">{p.slice(2, -2)}</span>
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i} className="italic">{p.slice(1, -1)}</em>
        return <Fragment key={i}>{p}</Fragment>
      })}
    </>
  )
}

/** Le même texte, sans les marques de mise en valeur. */
export const plain = (text: string) => text.replace(/\*\*([^*]+)\*\*|==([^=]+)==|__([^_]+)__|\*([^*\s][^*]*)\*/g, (_, a, b, c, d) => a ?? b ?? c ?? d)
