import { Check, FileText, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { MobemMark } from "@/components/ui/mobem-logo"

/**
 * Démonstration du hero, en HTML/CSS : un bulletin d'inscription arrive, ses champs sont extraits,
 * le tableau de suivi se met à jour ligne par ligne, la convocation est générée puis envoyée.
 * Boucle de 9 s (classes .demo-* de globals.css), figée sur l'état final si l'utilisateur préfère moins d'animations.
 * Données fictives.
 */

const ROWS = [
  { who: "Camille Durand", course: "Gestion de projet", date: "14 mars", done: "Convoquée", d: "1.1s" },
  { who: "Hugo Martin", course: "Excel avancé", date: "21 mars", done: "Dossier créé", d: "2.2s" },
  { who: "Léa Bernard", course: "Management", date: "2 avril", done: "Convention envoyée", d: "3.3s" },
  { who: "Nina Petit", course: "Gestion de projet", date: "14 mars", done: "Relance envoyée", d: "4.4s" },
]

const FIELDS = [
  { label: "Nom", value: "Camille Durand" },
  { label: "Formation", value: "Gestion de projet" },
  { label: "Session", value: "14 mars" },
  { label: "Financement", value: "OPCO" },
]

const STEPS = ["Reçu", "Extrait", "Classé", "Envoyé"]

export function StatusSwap({ pending = "À traiter", done, delay, className }: { pending?: string; done: string; delay: string; className?: string }) {
  return (
    <span className={cn("grid justify-items-end", className)}>
      <span className="demo-out status col-start-1 row-start-1 bg-sand text-ink-2" style={{ "--d": delay } as React.CSSProperties}>
        {pending}
      </span>
      <span className="demo-in status col-start-1 row-start-1 bg-brand-tint text-brand" style={{ "--d": delay } as React.CSSProperties}>
        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
        {done}
      </span>
    </span>
  )
}

export function HeroDemo({ className }: { className?: string }) {
  return (
    <figure className={cn("relative", className)} aria-label="Exemple : un bulletin d'inscription traité automatiquement, du PDF reçu à la convocation envoyée">
      <div className="relative pb-14 sm:pb-16" aria-hidden="true">
        {/* Document entrant : les champs extraits s'éclairent */}
        <div className="card relative z-20 w-[92%] -rotate-[1.2deg] p-4 shadow-md sm:w-[84%]">
          <div className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-sand text-ink">
                <FileText className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[12.5px] font-semibold text-ink">Bulletin_inscription.pdf</span>
                <span className="type-data block text-ink-3">PDF · reçu 09:14</span>
              </span>
            </span>
            <span className="status shrink-0 bg-sand text-ink-2">4 champs extraits</span>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-3 sm:grid-cols-4">
            {FIELDS.map((f, i) => (
              <div key={f.label} className="min-w-0">
                <dt className="text-[10.5px] uppercase tracking-[0.08em] text-ink-3">{f.label}</dt>
                <dd
                  className="demo-row -mx-1 mt-0.5 truncate rounded-[4px] px-1 py-0.5 text-[12px] font-semibold text-ink"
                  style={{ "--d": `${0.2 + i * 0.18}s` } as React.CSSProperties}
                >
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Connecteur du document vers le tableau */}
        <svg className="relative z-10 ml-10 h-6 w-4 sm:ml-14" viewBox="0 0 16 24" fill="none">
          <path d="M8 0 V 18" stroke="var(--mb-brand)" strokeWidth="1.5" strokeDasharray="3 3" className="demo-dash" />
          <path d="M4 15 L8 20 L12 15" stroke="var(--mb-brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Fenêtre principale : suivi des inscriptions */}
        <div className="ui-window relative ml-auto sm:w-[94%]">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <span className="flex items-center gap-2 font-display text-[14px] font-bold tracking-[-0.01em] text-ink">
              <MobemMark className="h-4 w-4 text-brand" />
              Suivi des inscriptions
            </span>
            <span className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-2">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-brand" />
              Automatique
            </span>
          </div>

          {/* Étapes du traitement */}
          <div className="border-b border-line bg-cream/60 px-4 py-3 sm:px-5">
            <div className="flex items-center justify-between">
              {STEPS.map((s, i) => (
                <span key={s} className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-2">
                  <span className="type-data text-ink-3">0{i + 1}</span>
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-line">
              <div className="demo-progress h-full rounded-full bg-brand" />
            </div>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase tracking-[0.08em] text-ink-3">
                <th className="px-4 py-2.5 font-semibold sm:px-5">Stagiaire</th>
                <th className="hidden px-2 py-2.5 font-semibold sm:table-cell">Session</th>
                <th className="px-4 py-2.5 text-right font-semibold sm:px-5">Statut</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.who} className="demo-row border-b border-line last:border-b-0" style={{ "--d": r.d } as React.CSSProperties}>
                  <td className="px-4 py-3 sm:px-5">
                    <span className="block text-[13.5px] font-semibold text-ink">{r.who}</span>
                    <span className="block text-[12px] text-ink-3">{r.course}</span>
                  </td>
                  <td className="type-data hidden px-2 py-3 text-ink-2 sm:table-cell">{r.date}</td>
                  <td className="px-4 py-3 text-right sm:px-5">
                    <StatusSwap done={r.done} delay={r.d} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Document généré */}
        <div
          className="demo-pop card absolute bottom-0 right-0 z-20 hidden w-[214px] p-3 shadow-lg sm:block lg:-right-3"
          style={{ "--d": "1.6s" } as React.CSSProperties}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-brand-tint text-brand">
              <FileText className="h-4 w-4" strokeWidth={2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold text-ink">Convocation_C-Durand.pdf</span>
              <span className="block text-[11px] text-ink-3">Générée depuis votre modèle</span>
            </span>
          </div>
        </div>

        {/* Notification de fin de traitement */}
        <div
          className="demo-pop card absolute bottom-0 left-4 z-20 flex w-[min(290px,calc(100%-32px))] items-center gap-3 p-3.5 shadow-lg sm:left-[8%]"
          style={{ "--d": "2.4s" } as React.CSSProperties}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
            <Send className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-semibold text-ink">Convocation envoyée</span>
            <span className="block truncate text-[12px] text-ink-3">À Camille Durand · rangée dans son dossier</span>
          </span>
        </div>
      </div>
      <figcaption className="type-caption mt-3 text-ink-3 sm:pl-[6%]">Exemple illustratif, données fictives.</figcaption>
    </figure>
  )
}
