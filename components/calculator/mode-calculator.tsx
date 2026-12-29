"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { ArrowRight, ChevronDown, Globe, GraduationCap } from "lucide-react"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { Container, Eyebrow, Section } from "@/components/home/primitives"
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

const MODE_ICONS: Record<CalcModeKey, typeof Globe> = { qualiopi: GraduationCap, site: Globe }
const PARAM = "calcul"

/** Entier avec espace insécable entre les milliers (1 800). */
const fmtInt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")
/** Heures : une décimale sous 10 h, entier au-delà. */
const fmtHours = (h: number) => (h < 10 && Math.round(h * 10) % 10 !== 0 ? (Math.round(h * 10) / 10).toString().replace(".", ",") : fmtInt(h))
const plural = (n: number, [one, many]: [string, string]) => (n > 1 ? many : one)
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

const isMode = (v: string | null): v is CalcModeKey => v === "qualiopi" || v === "site"

/** Nombre qui glisse vers sa nouvelle valeur ; immédiat si l'utilisateur préfère moins d'animations. */
function useAnimatedNumber(target: number) {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = from.current
    if (start === target) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      from.current = target
      setShown(target)
      return
    }
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 380)
      const eased = 1 - Math.pow(1 - p, 3)
      const v = start + (target - start) * eased
      from.current = v
      setShown(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return shown
}

/** Curseur linéaire et champ numérique synchronisés. */
function RangeField({
  label,
  short,
  unit,
  value,
  min,
  max,
  valueText,
  onChange,
}: {
  label: string
  short: string
  unit: string
  value: number
  min: number
  max: number
  valueText: string
  onChange: (v: number) => void
}) {
  const id = useId()
  const numberId = `${id}-n`
  const [draft, setDraft] = useState(String(value))
  useEffect(() => setDraft(String(value)), [value])
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-[14.5px] font-semibold text-ink">
          <span className="sm:hidden">{short}</span>
          <span className="max-sm:hidden">{label}</span>
        </label>
        <span className="flex shrink-0 items-center gap-2">
          <label htmlFor={numberId} className="sr-only">
            {label} (saisie)
          </label>
          <input
            id={numberId}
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
              const v = Number.isFinite(n) && draft !== "" ? clamp(Math.round(n), min, max) : value
              onChange(v)
              setDraft(String(v))
            }}
            className="w-[64px] rounded-md border border-line bg-cream px-2 py-1.5 text-right text-[15px] font-semibold text-brand tabular-nums focus:border-brand focus:outline-none"
          />
          <span className="whitespace-nowrap text-[13px] text-ink-2">{unit}</span>
        </span>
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
        className="calc-range mt-1.5 w-full sm:mt-2.5"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
      <div className="mt-0.5 flex justify-between text-[12px] text-ink-3 max-sm:hidden" aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}

/** Un mode du calculateur, avec son propre état : tâche, volume, durée, coût, bénévole. */
function ModePanel({ config, active }: { config: CalcModeConfig; active: boolean }) {
  const [taskIndex, setTaskIndex] = useState(0)
  const task = config.tasks[taskIndex]
  const [volume, setVolume] = useState(task.volume)
  const [minutes, setMinutes] = useState(task.minutes)
  const [cost, setCost] = useState(config.cost)
  const [volunteer, setVolunteer] = useState(false)
  const ids = useId()
  const helpId = `${ids}-help`

  const pick = (i: number) => {
    setTaskIndex(i)
    setVolume(config.tasks[i].volume)
    setMinutes(config.tasks[i].minutes)
  }

  const hours = calcHoursPerYear(volume, minutes)
  const days = calcWorkDays(hours)
  const euros = calcYearlyCost(hours, cost)
  const rawEuros = hours * cost
  const animatedHours = useAnimatedNumber(hours)

  const daysText = days === 0 ? "moins d'un jour" : `${fmtInt(days)} ${days > 1 ? "jours" : "jour"}`
  const eurosText = euros === 0 && rawEuros > 0 ? "moins de 100 €" : `${fmtInt(euros)} €`
  const showCost = !(config.volunteer && volunteer)

  return (
    <div className="grid h-full grid-rows-[auto_1fr] lg:grid-cols-[1.1fr_0.9fr] lg:grid-rows-1 [&>*]:min-w-0">
      {/* Réglages */}
      <div className="flex flex-col gap-5 p-5 sm:gap-7 sm:p-9">
        <fieldset className="min-w-0">
          <legend className="text-[14.5px] font-semibold text-ink">{config.tasksLegend}</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {config.tasks.map((t, i) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={taskIndex === i}
                aria-describedby={taskIndex === i ? helpId : undefined}
                onClick={() => pick(i)}
                className={cn(
                  "rounded-full px-3.5 py-2 text-left text-[13.5px] font-semibold leading-[1.25] transition-colors",
                  taskIndex === i ? "bg-ink text-white" : "bg-cream text-ink ring-1 ring-inset ring-ink/10 hover:bg-butter"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p id={helpId} className="mt-3 flex items-start gap-2 rounded-xl bg-cream px-3.5 py-2.5 text-[13.5px] leading-[1.45] text-ink-2">
            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            <span>
              <span className="font-semibold text-ink">{task.label} :</span> {task.help}
            </span>
          </p>
        </fieldset>

        <RangeField
          label={task.volumeQuestion}
          short={task.volumeShort}
          unit={task.volumeUnit}
          value={volume}
          min={task.volumeMin}
          max={task.volumeMax}
          valueText={`${volume} ${plural(volume, task.noun)} ${task.per}`}
          onChange={setVolume}
        />
        <RangeField
          label={task.minutesQuestion}
          short={task.minutesShort}
          unit="min"
          value={minutes}
          min={task.minutesMin}
          max={task.minutesMax}
          valueText={`${minutes} ${minutes > 1 ? "minutes" : "minute"} par ${task.noun[0]}`}
          onChange={setMinutes}
        />

        <div className="flex flex-col gap-3 border-t border-line pt-4 sm:pt-5">
          {config.volunteer && (
            <div>
              <label className="flex cursor-pointer items-center gap-2.5 text-[14.5px] font-semibold text-ink">
                <input
                  type="checkbox"
                  checked={volunteer}
                  onChange={(e) => setVolunteer(e.target.checked)}
                  aria-describedby={`${ids}-vol`}
                  className="h-[18px] w-[18px] accent-[var(--color-brand)]"
                />
                {config.volunteer.label}
              </label>
              <p id={`${ids}-vol`} className="mt-1 pl-[28px] text-[13px] leading-[1.45] text-ink-2">
                {config.volunteer.help}
              </p>
            </div>
          )}
          {showCost && (
            <div>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor={`${ids}-cost`} className="text-[14px] text-ink-2">
                  <span className="sm:hidden">{config.costShort}</span>
                  <span className="max-sm:hidden">{config.costLabel}</span>
                </label>
                <span className="flex shrink-0 items-center gap-2">
                  <input
                    id={`${ids}-cost`}
                    type="number"
                    inputMode="numeric"
                    min={config.costMin}
                    max={config.costMax}
                    value={cost}
                    aria-describedby={`${ids}-costhelp`}
                    onChange={(e) => setCost(clamp(Number(e.target.value) || 0, config.costMin, config.costMax))}
                    className="w-[64px] rounded-md border border-line bg-cream px-2 py-1.5 text-right text-[15px] font-semibold text-ink tabular-nums focus:border-brand focus:outline-none"
                  />
                  <span className="text-[13px] text-ink-2">€ / h</span>
                </span>
              </div>
              <p id={`${ids}-costhelp`} className="mt-1.5 text-[12.5px] leading-[1.45] text-ink-3">
                {config.costHelp}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Résultat */}
      <div className="flex flex-col bg-butter p-5 sm:p-9">
        <div aria-live={active ? "polite" : "off"} aria-atomic="true">
          <p className="text-[14px] font-semibold text-ink/75">{config.resultLabel}</p>
          <p className="mt-2 font-display text-[52px] font-[420] leading-none tracking-[-0.03em] text-ink tabular-nums sm:text-[72px]">
            <span aria-hidden="true">{fmtHours(animatedHours)}</span>
            <span className="sr-only">{fmtHours(hours)}</span> h<span className="text-[0.4em] tracking-normal"> / an</span>
          </p>
          <p className="mt-2.5 text-[13.5px] font-semibold text-ink/70 tabular-nums">
            {volume} {plural(volume, task.noun)} × {minutes} min × 12 mois
          </p>
          <p className="mt-3 text-[15px] leading-[1.5] text-ink/85 sm:text-[15.5px]">
            {showCost ? config.resultLine(daysText, eurosText) : config.resultLineNoCost(daysText)}
          </p>
        </div>

        <p className="mt-5 border-t border-ink/10 pt-5 text-[13.5px] leading-[1.55] text-ink/75">{config.warning}</p>

        <details className="group mt-4">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[13.5px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink [&::-webkit-details-marker]:hidden">
            {config.sourcesLabel}
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="mt-3 flex flex-col gap-2 text-[13px] leading-[1.5] text-ink/75">
            {config.sources.map((s) => (
              <li key={s.text} className="flex gap-2">
                <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-ink/50" />
                <span>{s.text}</span>
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-auto pt-6 sm:pt-7">
          <BookingButton className="h-auto min-h-12 w-full whitespace-normal py-3 text-center leading-[1.25]">
            {config.button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </BookingButton>
          <BookingNotice />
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
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? CALC_MODES.length - 1 : (i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1) + CALC_MODES.length) % CALC_MODES.length
    onChange(CALC_MODES[next])
    refs.current[CALC_MODES[next]]?.focus()
  }
  return (
    <div className="border-b border-line bg-cream/60 p-3 sm:p-4">
      <div role="radiogroup" aria-label="Type de calculateur" onKeyDown={onKey} className="grid grid-cols-2 gap-1.5 rounded-2xl bg-sand/70 p-1.5">
        {CALC_MODES.map((m) => {
          const Icon = MODE_ICONS[m]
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
                "flex items-center justify-center gap-2 rounded-xl px-2.5 py-2.5 sm:gap-2.5 text-left text-[13.5px] font-semibold leading-[1.25] transition-all sm:px-5 sm:py-3.5 sm:text-[15px]",
                checked ? "bg-paper text-ink shadow-[0_1px_0_rgba(43,33,26,0.06),0_6px_18px_-8px_rgba(43,33,26,0.35)] ring-1 ring-ink/10" : "text-ink-2 hover:bg-paper/60 hover:text-ink"
              )}
            >
              <span
                className={cn("flex h-7 w-7 shrink-0 items-center sm:h-8 sm:w-8 justify-center rounded-full transition-colors", checked ? "bg-brand text-white" : "bg-paper text-ink-2")}
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="sm:hidden">{CALC_CONFIG[m].switchShort}</span>
              <span className="max-sm:hidden">{CALC_CONFIG[m].switchLabel}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Couches empilées dans la même cellule : la hauteur reste celle de la plus haute, pas de saut au changement. */
function Stack({ mode, render }: { mode: CalcModeKey; render: (m: CalcModeKey, active: boolean) => React.ReactNode }) {
  return (
    <div className="grid">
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
 * Calculateur de la page d'accueil, en deux modes séparés (Qualiopi, site internet).
 * Le mode se lit et s'écrit dans l'adresse : ?calcul=qualiopi ou ?calcul=site.
 */
export function ModeCalculatorSection({ tone = "sand" }: { tone?: "sand" | "cream" | "paper" }) {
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
        <Stack
          mode={mode}
          render={(m) => {
            const c = CALC_CONFIG[m]
            return (
              <div className="flex flex-col">
                <Eyebrow>{c.eyebrow}</Eyebrow>
                <h2 id={`calculateur-titre-${m}`} className="type-section mt-4 max-w-[24ch] text-balance text-ink">
                  {c.title}
                </h2>
                <p className="type-lead mt-5 max-w-[60ch] text-ink-2 max-sm:hidden">{c.subtitle}</p>
              </div>
            )
          }}
        />
        <div className="mt-6 overflow-hidden rounded-[28px] bg-paper ring-1 ring-ink/5 md:mt-10">
          <ModeSwitch mode={mode} onChange={change} />
          <Stack mode={mode} render={(m, active) => <ModePanel config={CALC_CONFIG[m]} active={active} />} />
        </div>
      </Container>
    </Section>
  )
}
