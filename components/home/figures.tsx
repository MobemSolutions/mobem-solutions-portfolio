"use client"

import { useEffect, useRef, useState } from "react"
import { FIGURES } from "@/lib/automation-content"
import { SCROLL_ROW, SCROLL_ITEM } from "@/components/home/primitives"
import { cn } from "@/lib/utils"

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
      {suffix}
    </span>
  )
}

const TONES = ["bg-lavender", "bg-peach", "bg-sky"]

/** Chiffres de contexte, chacun avec sa source. */
export function FiguresSection() {
  return (
    <div className="mt-14 lg:mt-28" aria-labelledby="figures-heading">
      <h3 id="figures-heading" className="type-h3 text-center text-ink">
        Pourquoi s&apos;y mettre maintenant
      </h3>
      <ul className={cn("mt-6 md:mt-8 md:grid md:grid-cols-3 md:gap-5", SCROLL_ROW)}>
        {FIGURES.map((f, i) => (
          <li key={f.value} className={cn("flex flex-col rounded-lg p-6 sm:p-9", TONES[i % TONES.length], SCROLL_ITEM)}>
            <p className="font-display text-[52px] font-[420] leading-none tracking-[-0.04em] text-ink tabular-nums sm:text-[80px]">
              <CountUp from={f.countFrom} to={f.countTo} suffix={f.suffix} />
            </p>
            <p className="mt-5 max-w-[26ch] text-[16px] font-medium leading-[1.45] text-ink">{f.label}</p>
            <p className="type-caption mt-auto pt-6 text-ink/75">Source : {f.source}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
