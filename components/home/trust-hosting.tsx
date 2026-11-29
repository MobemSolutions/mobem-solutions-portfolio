"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeftRight, BellRing, Building2, Check, FileLock2, FileText, FolderOpen, KeyRound, Mail, Server, Table2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { HOSTING_OPTIONS, TRUST_POINTS } from "@/lib/automation-content"
import { Eyebrow } from "@/components/home/primitives"

const HOSTING_ICONS = [Server, Building2]
const TRUST_ICONS = [FileText, FileLock2, KeyRound, BellRing]

/** Schéma de circulation des données : vos outils, l'automatisation (selon l'hébergement choisi), les alertes. */
function DataFlow({ selected }: { selected: number }) {
  const option = HOSTING_OPTIONS[selected]
  const Host = HOSTING_ICONS[selected]
  return (
    <figure className="card flex flex-col p-6 sm:p-7" aria-labelledby="dataflow-title">
      <Eyebrow id="dataflow-title">Comment circulent vos données</Eyebrow>
      <div className="mt-6 flex flex-col items-stretch gap-3">
        {/* Vos outils */}
        <div className="rounded-sm border border-line bg-cream/60 p-4">
          <p className="text-[13px] font-semibold text-ink">Vos outils</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[
              { Icon: Mail, label: "Messagerie" },
              { Icon: FolderOpen, label: "Stockage" },
              { Icon: Table2, label: "Tableurs, logiciel métier" },
            ].map(({ Icon, label }) => (
              <li key={label} className="badge">
                <Icon className="h-3.5 w-3.5 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] leading-[1.5] text-ink-3">Vos fichiers restent ici.</p>
        </div>

        <div className="flex items-center gap-3 pl-4 text-[12.5px] text-ink-2">
          <ArrowLeftRight className="h-4 w-4 rotate-90 text-brand" strokeWidth={2} aria-hidden="true" />
          Accès révocables à tout moment
        </div>

        {/* L'automatisation, selon l'hébergement choisi */}
        <div key={selected} className="rounded-sm border border-brand/35 bg-paper p-4 animate-in fade-in-0 duration-500">
          <div className="flex items-center gap-3">
            <span className="icon-tile h-9 w-9">
              <Host className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[13px] font-semibold text-ink">L&apos;automatisation</span>
              <span className="block text-[12.5px] text-ink-2">{option.name}</span>
            </span>
          </div>
          <p className="mt-3 text-[12.5px] leading-[1.5] text-ink-3">
            {selected === 0 ? "Serveur situé en Europe, espace dédié à votre entreprise." : "Installée sur vos comptes ou votre serveur."}
          </p>
        </div>

        <div className="flex items-center gap-3 pl-4 text-[12.5px] text-ink-2">
          <BellRing className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
          Si une automatisation échoue : vous êtes prévenu, et nous aussi
        </div>
      </div>
      <p className="mt-auto pt-6 text-[12.5px] leading-[1.55] text-ink-3">
        <span className="block border-t border-line pt-4">
          Un contrat RGPD encadre chaque intervention. Le détail figure dans la{" "}
          <Link href="/confidentialite" className="underline underline-offset-2 hover:text-ink">politique de confidentialité</Link>.
        </span>
      </p>
    </figure>
  )
}

/**
 * Confiance, version interactive : les deux façons d'héberger se choisissent comme une formule,
 * le schéma de circulation des données suit le choix, puis les garanties valables dans les deux cas.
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

        <DataFlow selected={selected} />
      </div>

      {/* Ce qui vaut dans les deux cas */}
      <div className="mt-14 border-t border-line pt-10">
        <Eyebrow accent>Dans les deux cas</Eyebrow>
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
