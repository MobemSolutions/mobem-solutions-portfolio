"use client"

import { useEffect, useRef, useState } from "react"
import { FIGURES } from "@/lib/automation-content"
import { Eyebrow } from "@/components/home/primitives"

/** Compte jusqu'à `to` quand l'élément entre à l'écran (valeur finale directe si moins d'animations). */
function CountUp({ from, to, suffix = "" }: { from: number; to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setValue(from)
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 1400
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 4)
          setValue(Math.round(from + (to - from) * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [from, to])

  return (
    <span ref={ref}>
      {value}
      {suffix && <span className="text-brand">{suffix}</span>}
    </span>
  )
}

/** Chiffres de contexte, chacun avec sa source. */
export function FiguresSection() {
  return (
    <div className="mt-16 border-t border-line pt-10 lg:mt-24 lg:pt-12" aria-labelledby="figures-heading">
      <Eyebrow id="figures-heading" accent>
        Pourquoi s&apos;y mettre maintenant
      </Eyebrow>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
        {FIGURES.map((f) => (
          <li key={f.value} className="flex flex-col bg-paper p-6 sm:p-8">
            <p className="font-display text-[56px] font-bold leading-none tracking-[-0.045em] text-ink tabular-nums sm:text-[68px]">
              <CountUp from={f.countFrom} to={f.countTo} suffix={f.suffix} />
            </p>
            <p className="mt-4 max-w-[26ch] text-[16px] font-medium leading-[1.45] text-ink">{f.label}</p>
            <p className="type-caption mt-auto pt-6 text-ink-3">Source : {f.source}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
