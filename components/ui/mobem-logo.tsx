import { cn } from "@/lib/utils"

/** Symbole Mobem : le « m » trombone. Monochrome, hérite de la couleur du texte (currentColor). */
export function MobemMark({ className }: { className?: string }) {
  return (
    <svg viewBox="8 6 54 52" fill="none" aria-hidden="true" className={cn("shrink-0", className)}>
      <path d="M14 50V22a8 8 0 0 1 16 0v22a5 5 0 0 0 10 0V20a8 8 0 0 1 16 0v30" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Logo complet : le trombone pêche, lavande et bordeaux tient lieu de « m », suivi de « obem » en Fraunces (texte vectorisé).
 * `tone="creme"` pour les fonds sombres. Fichiers sources : brand-kit/ et public/brand/.
 */
export function MobemLogo({ className, tone = "couleur" }: { className?: string; tone?: "couleur" | "creme" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/mobem-logo-horizontal-${tone}.svg`}
      alt=""
      width={144}
      height={36}
      className={cn("h-9 w-auto", className)}
    />
  )
}
