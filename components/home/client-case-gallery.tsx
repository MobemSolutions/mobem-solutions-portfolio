"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

type Screen = { key: string; label: string; alt: string }

/** Pages du site du club capturées (ordinateur + mobile), dans l'ordre des vignettes. */
const SCREENS: Screen[] = [
  { key: "accueil", label: "Accueil", alt: "la page d'accueil" },
  { key: "activite", label: "Activité", alt: "la page de l'activité escalade" },
  { key: "agenda", label: "Agenda", alt: "l'agenda des sorties FFCAM" },
  { key: "actualites", label: "Actualités", alt: "la page des actualités et vidéos" },
  { key: "phototheque", label: "Photothèque", alt: "la photothèque" },
  { key: "racontez", label: "Récit de sortie", alt: "le formulaire « Racontez votre sortie »" },
  { key: "club", label: "Le club", alt: "la page « Qui sommes-nous »" },
]

export function ClientCaseGallery({ dir, urlLabel }: { dir: string; urlLabel: string }) {
  const [i, setI] = useState(0)
  const s = SCREENS[i]

  return (
    <div>
      <div className="relative pb-10 pr-10 sm:pr-16">
        {/* Navigateur stylisé */}
        <div className="overflow-hidden rounded-[14px] bg-paper shadow-md ring-1 ring-ink/10">
          <div className="flex items-center gap-1.5 border-b border-line bg-sand px-3 py-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-peach" />
            <span className="h-2.5 w-2.5 rounded-full bg-butter" />
            <span className="h-2.5 w-2.5 rounded-full bg-sage" />
            <span className="ml-3 truncate rounded-full bg-paper px-3 py-0.5 text-[11px] text-ink-3">{urlLabel}</span>
          </div>
          <Image
            key={`d-${s.key}`}
            src={`${dir}/ecran-${s.key}-ordinateur.webp`}
            alt={`Site du Club Alpin Français de Chamrousse sur ordinateur : ${s.alt}`}
            width={1600}
            height={1000}
            sizes="(min-width: 1024px) 560px, 90vw"
            className="block h-auto w-full animate-in fade-in-0 duration-300"
          />
        </div>
        {/* Téléphone */}
        <div className="absolute bottom-0 right-0 w-[26%] min-w-[92px] overflow-hidden rounded-[22px] border-[5px] border-ink bg-ink shadow-lg sm:rounded-[26px] sm:border-[6px]">
          <Image
            key={`m-${s.key}`}
            src={`${dir}/ecran-${s.key}-mobile.webp`}
            alt={`Le même site sur mobile : ${s.alt}`}
            width={520}
            height={1125}
            sizes="160px"
            className="block aspect-[1/2] w-full rounded-[17px] object-cover object-top animate-in fade-in-0 duration-300 sm:rounded-[20px]"
          />
        </div>
      </div>

      {/* Vignettes */}
      <div role="group" aria-label="Choisir une page du site à afficher" className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {SCREENS.map((t, k) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setI(k)}
            aria-pressed={k === i}
            className={cn(
              "group flex flex-col items-center gap-1.5 rounded-[10px] p-1 text-[12px] font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              k === i ? "text-ink" : "text-ink-3 hover:text-ink"
            )}
          >
            <span
              className={cn(
                "block w-full overflow-hidden rounded-[7px] ring-2 transition-[box-shadow,opacity]",
                k === i ? "ring-brand" : "opacity-75 ring-transparent group-hover:opacity-100 group-hover:ring-line-2"
              )}
            >
              <Image src={`${dir}/ecran-${t.key}-ordinateur.webp`} alt="" width={1600} height={1000} sizes="90px" className="block aspect-[16/10] h-auto w-full object-cover" />
            </span>
            <span className="text-center">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
