"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { Container, Section } from "@/components/home/primitives"
import {
  CALC_CONFIG,
  CALC_MODES,
  DEFAULT_CALC_MODE,
  calcHoursPerYear,
  calcWorkDays,
  calcYearlyCost,
  type CalcModeConfig,
  type CalcModeKey,
} from "@/lib/calculator-modes"
import { cn } from "@/lib/utils"

const PARAM = "calcul"

/** Entier avec espace insécable entre les milliers (1 800). */
const fmtInt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")
/** Heures : une décimale sous 10 h si besoin, entier au-delà. */
const fmtHours = (h: number) =>
  h < 10 && Math.round(h * 10) % 10 !== 0 ? (Math.round(h * 10) / 10).toString().replace(".", ",") : fmtInt(h)
const plural = (n: number, [one, many]: [string, string]) => (n > 1 ? many : one)
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const isMode = (v: string | null): v is CalcModeKey => v === "qualiopi" || v === "site"

/** Titre : le passage entre astérisques passe en italique bordeaux. */
function Title({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((p, i) =>
        i % 2 ? (
          <em key={i} className="font-display italic text-brand">
            {p}
          </em>
        ) : (
          p
        )
      )}
    </>
  )
}

/** Nombre qui glisse vers sa nouvelle valeur ; immédiat si l'utilisateur préfère moins d'animations. */
function useAnimatedNumber(target: number) {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = from.current
    if (start === target) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target
      setShown(target)
      return
    }
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 380)
      const v = start + (target - start) * (1 - Math.pow(1 - p, 3))
      from.current = v
      setShown(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return shown
}

/** Champ numérique discret, modifiable au clavier, synchronisé avec son curseur. */
function NumberField({
  id,
  label,
  value,
  min,
  max,
  onChange,
  className,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
  className?: string
}) {
  const [draft, setDraft] = useState(String(value))
  useEffect(() => setDraft(String(value)), [value])
  return (
    <>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value)
          const n = Number(e.target.value)
          if (e.target.value !== "" && Number.isFinite(n) && n >= min && n <= max) onChange(Math.round(n))
        }}
        onBlur={() => {
          const n = Number(draft)
          const v = draft !== "" && Number.isFinite(n) ? clamp(Math.round(n), min, max) : value
          onChange(v)
          setDraft(String(v))
        }}
        className={cn(
          "calc-number w-[3.4rem] rounded-md border border-transparent bg-transparent px-1.5 py-0.5 text-right text-[15px] font-semibold text-ink tabular-nums transition-colors hover:border-line focus:border-brand focus:bg-paper focus:outline-none",
          className
        )}
      />
    </>
  )
}

/** Curseur linéaire avec son libellé et sa valeur modifiable. */
function RangeField({
  label,
  value,
  min,
  max,
  valueText,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  valueText: string
  onChange: (v: number) => void
}) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-[13.5px] font-semibold text-ink-2">
          {label}
        </label>
        <NumberField id={`${id}-n`} label={`${label} (saisie)`} value={value} min={min} max={max} onChange={onChange} />
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        aria-valuetext={valueText}
        onChange={(e) => onChange(Number(e.target.value))}
        className="calc-range mt-1 w-full"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </div>
  )
}

/** Un mode du calculateur, avec son propre état : tâche, volume, durée, coût. */
function ModePanel({ config, active }: { config: CalcModeConfig; active: boolean }) {
  const [taskIndex, setTaskIndex] = useState(0)
  const task = config.tasks[taskIndex]
  const [volume, setVolume] = useState(task.volume)
  const [minutes, setMinutes] = useState(task.minutes)
  const [cost, setCost] = useState(config.cost)
  const [editCost, setEditCost] = useState(false)
  const ids = useId()

  const pick = (i: number) => {
    setTaskIndex(i)
    setVolume(config.tasks[i].volume)
    setMinutes(config.tasks[i].minutes)
  }

  const hours = calcHoursPerYear(volume, minutes)
  const days = calcWorkDays(hours)
  const euros = calcYearlyCost(hours, cost)
  const animatedHours = useAnimatedNumber(hours)
  const daysText = days === 0 ? "moins d'un jour" : `${fmtInt(days)} ${days > 1 ? "jours" : "jour"}`
  const eurosText = euros === 0 ? (hours * cost > 0 ? "moins de 100 €" : null) : `≈ ${fmtInt(euros)} €`

  return (
    <div className="grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-[28px] bg-paper shadow-[0_30px_60px_-45px_rgba(47,27,44,0.45)] ring-1 ring-ink/5 md:grid-cols-2 md:grid-rows-1 [&>*]:min-w-0">
      {/* Réglages */}
      <div className="flex flex-col gap-6 p-6 sm:gap-7 sm:p-9">
        <div>
          <label htmlFor={`${ids}-task`} className="text-[13.5px] font-semibold text-ink-2">
            La tâche
          </label>
          <div className="relative mt-2">
            <select
              id={`${ids}-task`}
              value={taskIndex}
              onChange={(e) => pick(Number(e.target.value))}
              className="w-full cursor-pointer appearance-none truncate rounded-[14px] border-[1.5px] border-line bg-paper py-3 pl-4 pr-11 text-[16px] font-semibold text-ink transition-colors hover:border-ink/30 focus:border-brand focus:outline-none"
            >
              {config.tasks.map((t, i) => (
                <option key={t.label} value={i}>
                  {t.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink" aria-hidden="true" />
          </div>
        </div>

        <RangeField
          label={task.volumeQuestion}
          value={volume}
          min={task.volumeMin}
          max={task.volumeMax}
          valueText={`${volume} ${plural(volume, task.noun)} ${task.per}`}
          onChange={setVolume}
        />
        <RangeField
          label={task.minutesQuestion}
          value={minutes}
          min={task.minutesMin}
          max={task.minutesMax}
          valueText={`${minutes} ${minutes > 1 ? "minutes" : "minute"} par ${task.noun[0]}`}
          onChange={setMinutes}
        />

        <div className="mt-auto text-[13px] text-ink-2">
          {editCost ? (
            <span className="flex flex-wrap items-center gap-1.5">
              {config.costName} :
              <NumberField
                id={`${ids}-cost`}
                label={`${config.costName}, en euros par heure`}
                value={cost}
                min={config.costMin}
                max={config.costMax}
                onChange={setCost}
                className="border-line bg-cream text-[14px]"
              />
              € / h
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setEditCost(true)}
              className="underline decoration-ink/30 underline-offset-[3px] hover:text-ink hover:decoration-ink"
            >
              {config.costName} : {cost} €/h · modifier
            </button>
          )}
        </div>
      </div>

      {/* Résultat, sur fond de sphères diffuses (pêche, lavande, bordeaux) */}
      <div className="calc-result relative flex flex-col p-6 sm:p-9">
        <div className="relative flex h-full flex-col">
          <div aria-live={active ? "polite" : "off"} aria-atomic="true">
            <p className="text-[13.5px] font-semibold text-ink-2">Chaque année</p>
            <p className="mt-1 font-display text-[68px] font-[420] leading-[0.95] tracking-[-0.035em] text-ink tabular-nums sm:text-[92px]">
              <span aria-hidden="true">{fmtHours(animatedHours)}</span>
              <span className="sr-only">{fmtHours(hours)}</span> h
            </p>
            <p className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-paper/90 px-4 py-2 text-[15px] font-semibold text-ink">{daysText}</span>
              {eurosText && <span className="rounded-full bg-paper/90 px-4 py-2 text-[15px] font-semibold text-ink">{eurosText}</span>}
            </p>
            <p className="mt-4 text-[13px] text-ink-2 tabular-nums">
              {volume} {plural(volume, task.noun)} × {minutes} min × 12 mois
            </p>
          </div>

          <div className="mt-auto pt-8">
            <BookingButton className="h-auto min-h-12 w-full whitespace-normal py-3 text-center leading-[1.25]">
              {config.button}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </BookingButton>
            <details className="group mt-3">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-[13px] text-ink-2 underline decoration-ink/30 underline-offset-[3px] hover:text-ink [&::-webkit-details-marker]:hidden">
                {config.sourcesLabel}
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="mt-3 flex flex-col gap-2 rounded-2xl bg-paper/85 p-4 text-[12.5px] leading-[1.5] text-ink-2">
                {config.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <BookingNotice className="px-1" />
            </details>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Sélecteur de mode : contrôle segmenté, flèches du clavier pour passer d'un mode à l'autre. */
function ModeSwitch({ mode, onChange }: { mode: CalcModeKey; onChange: (m: CalcModeKey) => void }) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return
    e.preventDefault()
    const i = CALC_MODES.indexOf(mode)
    const step = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? CALC_MODES.length - 1 : (i + step + CALC_MODES.length) % CALC_MODES.length
    onChange(CALC_MODES[next])
    refs.current[CALC_MODES[next]]?.focus()
  }
  return (
    <div
      role="radiogroup"
      aria-label="Type de calculateur"
      onKeyDown={onKey}
      className="grid w-full grid-cols-2 gap-0.5 rounded-full bg-[#E8DCCD] p-1 sm:inline-grid sm:w-auto"
    >
      {CALC_MODES.map((m) => {
        const checked = m === mode
        return (
          <button
            key={m}
            ref={(el) => {
              refs.current[m] = el
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(m)}
            className={cn(
              "rounded-full px-3 py-2.5 text-[13.5px] font-semibold transition-all sm:px-5 sm:text-[14px]",
              checked ? "bg-paper text-ink shadow-[0_2px_8px_-2px_rgba(43,33,26,0.25)]" : "text-ink-2 hover:text-ink"
            )}
          >
            {CALC_CONFIG[m].switchLabel}
          </button>
        )
      })}
    </div>
  )
}

/** Couches empilées dans la même cellule : la hauteur reste celle de la plus haute, pas de saut au changement. */
function Stack({
  mode,
  className,
  render,
}: {
  mode: CalcModeKey
  className?: string
  render: (m: CalcModeKey, active: boolean) => React.ReactNode
}) {
  return (
    <div className={cn("grid", className)}>
      {CALC_MODES.map((m) => {
        const active = m === mode
        return (
          <div
            key={m}
            inert={!active}
            className={cn(
              "col-start-1 row-start-1 min-w-0 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
              active ? "visible opacity-100" : "invisible translate-y-1 opacity-0"
            )}
          >
            {render(m, active)}
          </div>
        )
      })}
    </div>
  )
}

/**
 * Calculateur de la page d'accueil, en deux modes séparés (organisme de formation, site internet).
 * Le mode se lit et s'écrit dans l'adresse : ?calcul=qualiopi ou ?calcul=site.
 */
export function ModeCalculatorSection({ tone = "sand" }: { tone?: React.ComponentProps<typeof Section>["tone"] }) {
  const [mode, setMode] = useState<CalcModeKey>(DEFAULT_CALC_MODE)

  useEffect(() => {
    const read = () => {
      const v = new URLSearchParams(window.location.search).get(PARAM)
      if (isMode(v)) setMode(v)
    }
    read()
    window.addEventListener("popstate", read)
    return () => window.removeEventListener("popstate", read)
  }, [])

  const change = useCallback((m: CalcModeKey) => {
    setMode(m)
    const url = new URL(window.location.href)
    url.searchParams.set(PARAM, m)
    window.history.replaceState(window.history.state, "", url)
  }, [])

  return (
    <Section id="calculateur" tone={tone} aria-labelledby={`calculateur-titre-${mode}`}>
      <Container>
        <ModeSwitch mode={mode} onChange={change} />
        <Stack
          mode={mode}
          className="mt-6"
          render={(m) => (
            <h2 id={`calculateur-titre-${m}`} className="type-section max-w-[22ch] text-balance text-ink">
              <Title text={CALC_CONFIG[m].title} />
            </h2>
          )}
        />
        <Stack
          mode={mode}
          className="mt-7 sm:mt-9"
          render={(m, active) => <ModePanel config={CALC_CONFIG[m]} active={active} />}
        />
      </Container>
    </Section>
  )
}
