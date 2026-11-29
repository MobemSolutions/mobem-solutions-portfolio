"use client"

import { useState } from "react"
import Link from "next/link"
import { BellRing, Building2, Check, FileLock2, FileText, KeyRound, Server } from "lucide-react"
import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/utils"
import { HOSTING_OPTIONS, TRUST_POINTS } from "@/lib/automation-content"
import { Eyebrow } from "@/components/home/primitives"

const HOSTING_ICONS = [Server, Building2]
const TRUST_ICONS = [FileText, FileLock2, KeyRound, BellRing]

/**
 * Confiance, version interactive : les deux façons d'héberger se choisissent comme une formule,
 * une photo de bureau à côté, puis les garanties valables dans les deux cas.
 */
export function TrustHosting() {
  const [selected, setSelected] = useState(0)
  const option = HOSTING_OPTIONS[selected]

  return (
    <>
      <div className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-6">
        <div className="flex flex-col">
          <div
            role="radiogroup"
            aria-label="Où héberger votre automatisation"
            className="grid gap-3 sm:grid-cols-2 sm:gap-4"
            onKeyDown={(e) => {
              if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
                e.preventDefault()
                setSelected((s) => (s + 1) % HOSTING_OPTIONS.length)
              }
            }}
          >
            {HOSTING_OPTIONS.map((o, i) => {
              const Icon = HOSTING_ICONS[i]
              const on = i === selected
              return (
                <button
                  key={o.name}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setSelected(i)}
                  className={cn(
                    "card flex flex-col p-5 text-left transition-[border-color,box-shadow] duration-300 sm:p-6",
                    on ? "border-brand shadow-md" : "hover:border-line-2"
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="icon-tile" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="flex items-center gap-2.5">
                    <span className={cn("badge !py-0.5", i === 0 && "text-brand")}>{o.badge}</span>
                    <span
                      className={cn(
                        "grid h-5 w-5 place-items-center rounded-full border transition-colors duration-300",
                        on ? "border-brand bg-brand text-white" : "border-line-2 bg-paper text-transparent"
                      )}
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    </span>
                  </span>
                  <span className="type-feature mt-5 text-ink">{o.name}</span>
                  <span className="mt-2 text-[14.5px] leading-[1.6] text-ink-2">{o.text}</span>
                  <span className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
                    {o.items.map((item) => (
                      <span key={item} className="flex items-start gap-2.5 text-[14px] text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
          {/* Ce que l'option choisie veut dire, en une phrase */}
          <p key={selected} aria-live="polite" className="mt-5 text-[15px] leading-[1.6] text-ink-2 animate-in fade-in-0 duration-500">
            <span className="font-semibold text-ink">{option.name}&nbsp;:</span> {option.note}
          </p>
        </div>

        <div className="flex flex-col">
          <Photo
            src="/images/confiance.jpg"
            alt="Un bureau clair près d'une fenêtre, ordinateur et écran posés sur la table"
            ratio="aspect-[4/3] lg:aspect-auto lg:flex-1"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
          <p className="mt-4 text-[13.5px] leading-[1.55] text-ink-3">
            Un contrat RGPD encadre chaque intervention. Le détail figure dans la{" "}
            <Link href="/confidentialite" className="underline underline-offset-2 hover:text-ink">politique de confidentialité</Link>.
          </p>
        </div>
      </div>

      {/* Ce qui vaut dans les deux cas */}
      <div className="mt-14 border-t border-line pt-10">
        <Eyebrow>Dans les deux cas</Eyebrow>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((p, i) => {
            const Icon = TRUST_ICONS[i]
            return (
              <li key={p.title} className="flex flex-col gap-3" data-animate="" data-delay={String(i * 100)}>
                <Icon className="h-5 w-5 text-brand" strokeWidth={1.75} aria-hidden="true" />
                <span className="type-feature text-ink">{p.title}</span>
                <span className="text-[14.5px] leading-[1.6] text-ink-2">{p.text}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
