import { METHOD_STEPS } from "@/lib/automation-content"

const TONES = ["bg-butter", "bg-peach", "bg-lavender", "bg-sage"]

/** Les quatre étapes de la méthode : une pastille colorée numérotée, un titre, un texte. */
export function MethodSteps() {
  return (
    <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
      {METHOD_STEPS.map((step, i) => (
        <li key={step.num} className="flex flex-col border-t border-ink/10 pt-6" data-animate="" data-delay={String(i * 100)}>
          <span
            className={`grid h-14 w-14 place-items-center rounded-full font-display text-[26px] font-[450] text-ink ${TONES[i]}`}
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <h3 className="type-h3 mt-6 text-ink">{step.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}
