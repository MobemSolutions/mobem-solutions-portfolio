import { METHOD_STEPS } from "@/lib/automation-content"

/** Les quatre étapes de la méthode, côte à côte : un numéro, un titre, un texte. */
export function MethodSteps() {
  return (
    <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
      {METHOD_STEPS.map((step, i) => (
        <li key={step.num} className="card flex flex-col p-6 sm:p-7" data-animate="" data-delay={String(i * 100)}>
          <span className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-brand">{i + 1}</span>
          <h3 className="type-h3 mt-6 text-ink">{step.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}
