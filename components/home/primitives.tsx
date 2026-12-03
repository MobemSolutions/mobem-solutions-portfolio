import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { Rich } from "@/lib/rich"

/** Sur mobile : rangée de cartes qui défile horizontalement (avec un aperçu de la suivante). Grille à partir de md. */
export const SCROLL_ROW =
  "max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:scroll-px-5 max-md:px-5 max-md:pb-2 scrollbar-none"
export const SCROLL_ITEM = "max-md:w-[82%] max-md:shrink-0 max-md:snap-start"

/** Indication « faites glisser », visible seulement sur mobile. */
export function SwipeHint({ className }: { className?: string }) {
  return <p className={cn("mt-3 text-[13px] text-ink-3 md:hidden", className)}>Faites glisser pour voir la suite →</p>
}

/** Conteneur commun : 1200 px au plus, marges latérales selon l'écran. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>
}

const TONES = {
  cream: "bg-cream",
  paper: "bg-paper",
  sand: "bg-sand",
  night: "bg-night text-white",
}

/**
 * Section de page : rythme vertical normalisé (72 → 104 px) et fond choisi parmi les surfaces du système.
 * `tight` pour les sections rapprochées (48 → 64 px).
 */
export function Section({
  id,
  tone = "cream",
  tight,
  bordered,
  className,
  children,
  ...rest
}: {
  id?: string
  tone?: keyof typeof TONES
  tight?: boolean
  /** Filet fin en haut, pour séparer deux sections de même fond */
  bordered?: boolean
  className?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      id={id}
      className={cn(
        TONES[tone],
        tight ? "py-12 sm:py-16" : "py-[72px] sm:py-20 lg:py-[104px]",
        bordered && "border-t border-line",
        className
      )}
      {...rest}
    >
      {children}
    </section>
  )
}

interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: React.ReactNode
  text?: React.ReactNode
  align?: "left" | "center"
  as?: "h1" | "h2"
  /** Sur fond sombre */
  inverted?: boolean
  className?: string
}

/** Titre de section : label, titre Manrope, sous-titre court. */
export function SectionHeading({ id, eyebrow, title, text, align = "left", as: Tag = "h2", inverted, className }: SectionHeadingProps) {
  return (
    <div data-animate="" className={cn("flex flex-col", align === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow && <Eyebrow className={inverted ? "text-white/60" : undefined}>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={cn(
          Tag === "h1" ? "type-display max-w-[18ch]" : "type-section max-w-[22ch]",
          eyebrow && "mt-4",
          inverted ? "text-white" : "text-ink",
          "text-balance",
          align === "center" && "mx-auto"
        )}
      >
        {title}
      </Tag>
      {text && (
        <p className={cn("type-lead mt-5 max-w-[60ch]", inverted ? "text-white/70" : "text-ink-2", align === "center" && "mx-auto")}>
          {typeof text === "string" ? <Rich text={text} /> : text}
        </p>
      )}
    </div>
  )
}

export function SourceCaption({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("type-caption text-ink-3", className)}>{children}</p>
}

/** Questions fréquentes : accordéon à filets fins, une question ouverte à la fois n'est pas imposée. */
export function FaqList({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-ink/10 border-y border-ink/10", className)}>
      {items.map((item) => (
        <details key={item.question} className="faq-details group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 sm:py-6">
            <span className="faq-q text-[17px] font-semibold leading-[1.4] text-ink transition-colors sm:text-[18px]">
              {item.question}
            </span>
            <span
              className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-2"
              aria-hidden="true"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
            </span>
          </summary>
          <p className="max-w-[68ch] pb-6 pr-10 text-[15.5px] leading-[1.7] text-ink-2"><Rich text={item.answer} /></p>
        </details>
      ))}
    </div>
  )
}

/** Label en capitales espacées. */
export function Eyebrow({
  children,
  className,
  id,
  as: Tag = "p",
  accent,
}: {
  children: React.ReactNode
  className?: string
  id?: string
  as?: "p" | "h2" | "span"
  /** Bordeaux, pour les labels importants */
  accent?: boolean
}) {
  return (
    <Tag id={id} className={cn("eyebrow", accent ? "text-brand" : "text-ink-3", className)}>
      {children}
    </Tag>
  )
}

/** Enchaînement d'étapes d'un processus : pastilles numérotées, la flèche reste accrochée à l'étape précédente. */
const FLOW_TONES = ["bg-butter", "bg-peach", "bg-lavender", "bg-sage", "bg-sky"]

export function FlowLine({ steps, className }: { steps: string[]; className?: string }) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-y-2.5", className)} aria-label={steps.join(", puis ")}>
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span className={cn("inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-[13.5px] font-semibold text-ink", FLOW_TONES[i % FLOW_TONES.length])}>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-paper text-[12px] font-bold text-brand">{i + 1}</span>
            {s}
          </span>
          {i < steps.length - 1 && (
            <svg viewBox="0 0 20 10" className="mx-1.5 h-2.5 w-5 text-ink/35" aria-hidden="true">
              <path d="M1 5h16m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  )
}

