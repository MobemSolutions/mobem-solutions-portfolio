"use client"

import { useEffect, useState } from "react"
import { Gauge, Search, Wrench, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { METHOD_STEPS } from "@/lib/automation-content"

const ICONS = [Search, Zap, Gauge, Wrench]

/**
 * Les quatre étapes de la méthode, en frise : un filet bordeaux avance d'une étape à l'autre.
 * Le survol ou le focus d'une étape prend la main sur le défilement automatique.
 */
export function MethodSteps() {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)

  useEffect(() => {
    if (hovered !== null) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setActive((i) => (i + 1) % METHOD_STEPS.length), 3200)
    return () => clearInterval(id)
  }, [hovered])

  const current = hovered ?? active
  const count = METHOD_STEPS.length

  return (
    <div className="relative mt-12 lg:mt-16">
      {/* Filet de progression : vertical sur mobile, horizontal en grand écran */}
      <div className="absolute bottom-6 left-[19px] top-6 w-px bg-line lg:hidden" aria-hidden="true">
        <div className="timeline-fill absolute inset-0 origin-top bg-brand" style={{ transform: `scaleY(${current / (count - 1)})` }} />
      </div>
      <div className="absolute left-[19px] right-[calc(25%-37px)] top-[19px] hidden h-px bg-line lg:block" aria-hidden="true">
        <div className="timeline-fill absolute inset-0 origin-left bg-brand" style={{ transform: `scaleX(${current / (count - 1)})` }} />
      </div>

      <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
        {METHOD_STEPS.map((step, i) => {
          const on = i === current
          const reached = i <= current
          const Icon = ICONS[i]
          return (
            <li
              key={step.num}
              tabIndex={0}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => {
                setHovered(null)
                setActive(i)
              }}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              aria-current={on ? "step" : undefined}
              className="timeline-step group grid grid-cols-[40px_1fr] content-start gap-5 rounded-md outline-none lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:gap-6"
            >
              <span
                className={cn(
                  "timeline-dot relative z-10 grid h-10 w-10 place-items-center rounded-full border font-display text-[14px] font-bold",
                  on ? "border-brand bg-brand text-white" : reached ? "border-brand bg-paper text-brand" : "border-line-2 bg-paper text-ink-3"
                )}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div
                className={cn(
                  "card h-full p-6 transition-[border-color,box-shadow] duration-500",
                  on ? "border-brand/35 shadow-md" : "group-hover:border-line-2"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="type-data text-ink-3">Étape {step.num}</span>
                  <Icon className={cn("h-5 w-5 transition-colors duration-500", on ? "text-brand" : "text-ink-4")} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="type-h3 mt-4 text-ink">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{step.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
