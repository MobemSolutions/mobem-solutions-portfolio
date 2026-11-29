import { ArrowRight, Check, CircleAlert, FolderOpen, Mail, Table2 } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Petites interfaces illustrant chaque étape de la méthode, dans la grammaire des démonstrations du site :
 * surface blanche, filet fin, accents bordeaux. Purement illustratives (aria-hidden), sans chiffre client.
 */

function Frame({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("ui-window !shadow-md", className)} aria-hidden="true">
      <div className="border-b border-line px-4 py-2.5 text-[12px] font-semibold text-ink-2">{title}</div>
      <div className="p-4">{children}</div>
    </div>
  )
}

/** 1. Diagnostiquer : les tâches passées en revue, triées */
function Diagnose() {
  const rows = [
    { t: "Relances de pièces manquantes", tag: "À automatiser", on: true },
    { t: "Convocations et rappels", tag: "À automatiser", on: true },
    { t: "Classement des factures reçues", tag: "À automatiser", on: true },
    { t: "Réponse aux questions clients", tag: "À garder", on: false },
  ]
  return (
    <Frame title="Vos tâches répétitives">
      <ul className="flex flex-col gap-2">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center justify-between gap-3 rounded-sm border border-line px-3 py-2">
            <span className="truncate text-[12.5px] font-medium text-ink">{r.t}</span>
            <span className={cn("status shrink-0", r.on ? "bg-brand-tint text-brand" : "bg-sand text-ink-2")}>{r.tag}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/** 2. Automatiser : un déclencheur relié à vos outils */
function Automate() {
  const tools = [
    { Icon: Mail, l: "Messagerie" },
    { Icon: FolderOpen, l: "Stockage" },
    { Icon: Table2, l: "Tableur" },
  ]
  return (
    <Frame title="Automatisation reliée à vos outils">
      <div className="flex items-center gap-3">
        <span className="rounded-sm border border-brand/40 bg-brand-tint px-3 py-2 text-[12px] font-semibold text-brand">Pièce reçue</span>
        <ArrowRight className="h-4 w-4 shrink-0 text-ink-4" />
        <span className="h-px flex-1 bg-line" />
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {tools.map(({ Icon, l }) => (
          <li key={l} className="flex flex-col items-center gap-1.5 rounded-sm border border-line px-2 py-3 text-center">
            <Icon className="h-4 w-4 text-ink-2" strokeWidth={1.75} />
            <span className="text-[11.5px] font-medium text-ink">{l}</span>
            <Check className="h-3.5 w-3.5 text-brand" strokeWidth={3} />
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/** 3. Mesurer : avant / après (exemple type des organismes de formation) */
function Measure() {
  return (
    <Frame title="Temps passé par mois · exemple type">
      <div className="flex flex-col gap-3">
        <div>
          <div className="flex justify-between text-[12px] text-ink-2">
            <span>Avant</span>
            <span className="type-data">6 h</span>
          </div>
          <div className="mt-1.5 h-2.5 rounded-full bg-line-2" />
        </div>
        <div>
          <div className="flex justify-between text-[12px] font-semibold text-ink">
            <span>Après</span>
            <span className="type-data text-brand">45 min</span>
          </div>
          <div className="mt-1.5 h-2.5 w-[12.5%] rounded-full bg-brand" />
        </div>
      </div>
    </Frame>
  )
}

/** 4. Maintenir : surveillance et alerte */
function Maintain() {
  const rows = [
    { t: "Relances clients", ok: true },
    { t: "Classement des factures", ok: true },
    { t: "Convocations", ok: false },
  ]
  return (
    <Frame title="Surveillance">
      <ul className="flex flex-col gap-2">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center justify-between gap-3 rounded-sm border border-line px-3 py-2">
            <span className="text-[12.5px] font-medium text-ink">{r.t}</span>
            {r.ok ? (
              <span className="status bg-sand text-ink-2">
                <Check className="h-3 w-3" strokeWidth={3} /> En service
              </span>
            ) : (
              <span className="status bg-brand-tint text-brand">
                <CircleAlert className="h-3 w-3" strokeWidth={2.5} /> Alerte envoyée
              </span>
            )}
          </li>
        ))}
      </ul>
    </Frame>
  )
}

export const STEP_VISUALS = [Diagnose, Automate, Measure, Maintain]
