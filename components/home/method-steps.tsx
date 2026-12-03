import { METHOD_STEPS } from "@/lib/automation-content"
import { SCROLL_ROW, SCROLL_ITEM } from "@/components/home/primitives"
import { cn } from "@/lib/utils"
import { Rich } from "@/lib/rich"

const TONES = ["bg-butter", "bg-peach", "bg-lavender", "bg-sage"]

/** Les quatre étapes de la méthode : une pastille colorée numérotée, un titre, un texte. */
export function MethodSteps() {
  return (
    <ol className={cn("mt-8 md:mt-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:mt-16 lg:grid-cols-4", SCROLL_ROW)}>
      {METHOD_STEPS.map((step, i) => (
        <li key={step.num} className={cn("flex flex-col border-t border-ink/10 pt-6 max-md:rounded-lg max-md:border-t-0 max-md:bg-paper max-md:p-6", SCROLL_ITEM)} data-animate="" data-delay={String(i * 100)}>
          <span
            className={`grid h-14 w-14 place-items-center rounded-full font-display text-[26px] font-[450] text-ink ${TONES[i]}`}
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <h3 className="type-h3 mt-6 text-ink">{step.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.65] text-ink-2"><Rich text={step.text} /></p>
        </li>
      ))}
    </ol>
  )
}
