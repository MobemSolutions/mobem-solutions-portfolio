import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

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
          {text}
        </p>
      )}
    </div>
  )
}

/** Mot mis en valeur dans un titre (bordeaux). */
export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>
}

export function SourceCaption({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("type-caption text-ink-3", className)}>{children}</p>
}

/** Questions fréquentes : accordéon à filets fins, une question ouverte à la fois n'est pas imposée. */
export function FaqList({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  return (
    <div className={cn("card divide-y divide-line", className)}>
      {items.map((item) => (
        <details key={item.question} className="faq-details group px-5 sm:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 sm:py-6">
            <span className="faq-q font-display text-[17px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink transition-colors sm:text-[18px]">
              {item.question}
            </span>
            <span
              className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-2"
              aria-hidden="true"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
            </span>
          </summary>
          <p className="max-w-[68ch] pb-6 pr-10 text-[15.5px] leading-[1.7] text-ink-2">{item.answer}</p>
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
  /** Bordeaux, avec un filet à gauche : pour les labels importants */
  accent?: boolean
}) {
  return (
    <Tag
      id={id}
      className={cn("eyebrow inline-flex items-center gap-2.5", accent ? "text-brand" : "text-ink-3", className)}
    >
      {accent && <span className="h-px w-5 bg-brand" aria-hidden="true" />}
      {children}
    </Tag>
  )
}

/** Mention « exemple illustratif » posée sur les démonstrations. */
export function IllustrativeNote({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <p className={cn("type-caption", inverted ? "text-white/55" : "text-ink-3", className)}>
      Exemple illustratif, données fictives.
    </p>
  )
}
