"use client"

import { useState } from "react"
import Link from "next/link"
import { BellRing, Building2, Check, FileLock2, FileText, KeyRound, Server } from "lucide-react"
import { FramedPhoto } from "@/components/ui/photo"
import { cn } from "@/lib/utils"
import { HOSTING_OPTIONS, TRUST_POINTS } from "@/lib/automation-content"

const HOSTING_ICONS = [Server, Building2]
const TRUST_ICONS = [FileText, FileLock2, KeyRound, BellRing]

/**
 * Confiance, sur le bloc aubergine : les deux façons d'héberger se choisissent comme une formule
 * (la carte retenue passe en clair), une photo à côté, puis les garanties valables dans les deux cas.
 */
export function TrustHosting() {
  const [selected, setSelected] = useState(0)
  const option = HOSTING_OPTIONS[selected]

  return (
    <>
      <div className="mt-8 grid gap-6 lg:mt-14 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
        <div className="flex flex-col">
          <div
            role="radiogroup"
            aria-label="Où héberger votre automatisation"
            className="grid grid-cols-2 gap-3 sm:gap-4"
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
                    "flex flex-col rounded-lg p-4 text-left transition-[background-color,color] duration-500 sm:p-7",
                    on ? "bg-cream text-ink" : "bg-white/[0.06] text-white hover:bg-white/10"
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={cn("grid h-11 w-11 place-items-center rounded-full", on ? "bg-butter text-ink" : "bg-white/10 text-white")} aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span
                      className={cn(
                        "grid h-6 w-6 place-items-center rounded-full border transition-colors duration-300",
                        on ? "border-brand bg-brand text-white" : "border-white/30 text-transparent"
                      )}
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                    </span>
                  </span>
                  <span className={cn("mt-4 text-[12.5px] font-semibold sm:mt-5 sm:text-[13px]", on ? "text-brand" : "text-white/65")}>{o.badge}</span>
                  <span className="mt-1 font-display text-[19px] font-[450] leading-tight sm:text-[24px]">{o.name}</span>
                  <span className={cn("mt-2 text-[14.5px] leading-[1.6] max-sm:hidden", on ? "text-ink-2" : "text-white/75")}>{o.text}</span>
                  <span className={cn("mt-5 flex flex-col gap-2 border-t pt-4 max-sm:hidden", on ? "border-ink/10" : "border-white/10")}>
                    {o.items.map((item) => (
                      <span key={item} className="flex items-start gap-2.5 text-[14px]">
                        <Check className={cn("mt-0.5 h-4 w-4 shrink-0", on ? "text-brand" : "text-white/65")} strokeWidth={2.5} aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
          {/* Mobile : le détail de l'option choisie, sous les deux cartes compactes */}
          <div key={`m-${selected}`} className="mt-3 rounded-lg bg-white/[0.06] p-4 text-white animate-in fade-in-0 duration-500 sm:hidden">
            <p className="text-[14px] leading-[1.55] text-white/80">{option.text}</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {option.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13.5px]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-butter" strokeWidth={2.5} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {/* Ce que l'option choisie veut dire, en une phrase */}
          <p key={selected} aria-live="polite" className="mt-5 text-[15px] leading-[1.6] text-white/75 animate-in fade-in-0 duration-500">
            <span className="font-semibold text-white">{option.name}&nbsp;:</span> {option.note}
          </p>
        </div>

        <div className="flex flex-col max-lg:hidden">
          <FramedPhoto
            src="/images/confiance.jpg"
            alt="Un bureau clair près d'une fenêtre, ordinateur et écran posés sur la table"
            tone="peach"
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
          <p className="mt-4 text-[13.5px] leading-[1.55] text-white/65">
            Un contrat RGPD encadre chaque intervention. Le détail figure dans la{" "}
            <Link href="/confidentialite" className="underline underline-offset-2 hover:text-white">
              politique de confidentialité
            </Link>
            .
          </p>
        </div>
      </div>

      {/* Ce qui vaut dans les deux cas */}
      <div className="mt-10 border-t border-white/10 pt-8 sm:mt-16 sm:pt-10">
        <p className="type-h3 text-white">Dans les deux cas</p>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-6 sm:mt-8 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-4">
          {TRUST_POINTS.map((p, i) => {
            const Icon = TRUST_ICONS[i]
            return (
              <li key={p.title} className="flex flex-col gap-3" data-animate="" data-delay={String(i * 100)}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-butter" aria-hidden="true">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <span className="text-[16px] font-semibold text-white">{p.title}</span>
                <span className="text-[13.5px] leading-[1.55] text-white/75 sm:text-[14.5px] sm:leading-[1.6]">{p.text}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
