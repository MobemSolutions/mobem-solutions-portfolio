"use client"

import { useId, useState } from "react"
import { ArrowRight } from "lucide-react"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { CALC_PRESETS, DEFAULT_HOURLY_COST, hoursPerYear, type CalcPreset } from "@/lib/calculator"
import { cn } from "@/lib/utils"

/** Nombre entier avec espace fine entre les milliers (1 890). */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")

/** Paliers du curseur de fréquence : précis sur les petites valeurs, large sur les grandes. */
const FREQ_STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400]
const MINUTE_STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 45, 60, 75, 90, 120]
const nearest = (steps: number[], v: number) => steps.reduce((best, s, i) => (Math.abs(s - v) < Math.abs(steps[best] - v) ? i : best), 0)

/** Curseur avec son libellé et sa valeur affichée. */
function Slider({ label, short, value, steps, unit, onChange }: { label: string; short: string; value: number; steps: number[]; unit: string; onChange: (v: number) => void }) {
  const id = useId()
  const index = nearest(steps, value)
  const pct = (index / (steps.length - 1)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[14.5px] font-semibold text-ink">
          <span className="sm:hidden">{short}</span>
          <span className="max-sm:hidden">{label}</span>
        </label>
        <span className="type-data shrink-0 whitespace-nowrap text-[15px] font-semibold text-brand tabular-nums">
          {value} {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={steps.length - 1}
        step={1}
        value={index}
        aria-valuetext={`${value} ${unit}`}
        onChange={(e) => onChange(steps[Number(e.target.value)])}
        className="calc-range mt-1.5 w-full sm:mt-3"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
      <div className="mt-1 flex justify-between text-[12px] text-ink-3 max-sm:hidden">
        <span>{steps[0]}</span>
        <span>{steps[steps.length - 1]}</span>
      </div>
    </div>
  )
}

/**
 * Calculateur de temps passé : une tâche, sa fréquence, sa durée, et le coût horaire.
 * Donne le temps passé par an aujourd'hui ; la part automatisable se mesure pendant l'échange.
 */
export function TimeCalculator({ trade = "general", className }: { trade?: string; className?: string }) {
  const presets: CalcPreset[] = CALC_PRESETS[trade] ?? CALC_PRESETS.general
  const [preset, setPreset] = useState(0)
  const [perMonth, setPerMonth] = useState(presets[0].perMonth)
  const [minutes, setMinutes] = useState(presets[0].minutes)
  const [cost, setCost] = useState(DEFAULT_HOURLY_COST)
  const costId = useId()

  const pick = (i: number) => {
    setPreset(i)
    setPerMonth(presets[i].perMonth)
    setMinutes(presets[i].minutes)
  }

  const hours = hoursPerYear(perMonth, minutes)
  const days = hours / 7
  const euros = hours * cost

  return (
    <div className={cn("grid overflow-hidden rounded-[28px] bg-paper ring-1 ring-ink/5 lg:grid-cols-[1.1fr_0.9fr] [&>*]:min-w-0", className)}>
      {/* Réglages */}
      <div className="flex flex-col gap-4 p-5 sm:gap-7 sm:p-9">
        <fieldset className="min-w-0">
          <legend className="text-[14.5px] font-semibold text-ink">La tâche</legend>
          <div className="-mx-5 mt-2.5 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-none sm:-mx-9 sm:px-9 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
            {presets.map((p, i) => (
              <button
                key={p.label}
                type="button"
                aria-pressed={preset === i}
                onClick={() => pick(i)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors",
                  preset === i ? "bg-ink text-white" : "bg-cream text-ink ring-1 ring-inset ring-ink/10 hover:bg-butter"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
        <Slider label="Combien de fois par mois ?" short="Fois par mois" value={perMonth} steps={FREQ_STEPS} unit="fois" onChange={setPerMonth} />
        <Slider label="Combien de minutes à chaque fois ?" short="Minutes à chaque fois" value={minutes} steps={MINUTE_STEPS} unit="min" onChange={setMinutes} />
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4 sm:pt-5">
          <label htmlFor={costId} className="text-[14px] text-ink-2">
            <span className="sm:hidden">Coût horaire chargé</span>
            <span className="max-sm:hidden">Coût horaire chargé de la personne qui s&apos;en occupe</span>
          </label>
          <span className="flex shrink-0 items-center gap-2">
            <input
              id={costId}
              type="number"
              inputMode="numeric"
              min={10}
              max={300}
              value={cost}
              onChange={(e) => setCost(Math.max(0, Math.min(300, Number(e.target.value) || 0)))}
              className="w-[72px] rounded-md border border-line bg-cream px-3 py-1.5 text-right sm:py-2 text-[15px] font-semibold text-ink tabular-nums focus:border-brand focus:outline-none"
            />
            <span className="text-[14px] text-ink-2">€ / h</span>
          </span>
        </div>
      </div>

      {/* Résultat */}
      <div className="flex flex-col bg-butter p-5 sm:p-9" aria-live="polite">
        <p className="text-[14px] font-semibold text-ink/70">Temps passé sur cette tâche</p>
        <p className="mt-1.5 font-display text-[46px] font-[420] leading-none sm:mt-2 tracking-[-0.03em] text-ink tabular-nums sm:text-[72px]">
          {fmt(hours)} h<span className="text-[0.4em] tracking-normal"> / an</span>
        </p>
        <p className="mt-2 text-[15px] leading-[1.5] text-ink/80 sm:mt-3 sm:text-[15.5px]">
          soit environ <strong className="font-semibold text-ink">{fmt(days)} jours de travail</strong> et{" "}
          <strong className="font-semibold text-ink">{fmt(euros)} €</strong> par an.
        </p>
        <p className="mt-4 border-t border-ink/10 pt-4 text-[12.5px] leading-[1.5] text-ink/70 sm:mt-5 sm:pt-5 sm:text-[13.5px]">
          C&apos;est une estimation du temps passé aujourd&apos;hui. La part réellement automatisable dépend de vos outils : nous la mesurons avec vous pendant
          l&apos;échange.
        </p>
        <div className="mt-auto pt-5 sm:pt-7">
          <BookingButton className="w-full">
            Voir ce qu&apos;on peut récupérer
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </BookingButton>
          <BookingNotice />
        </div>
      </div>
    </div>
  )
}
