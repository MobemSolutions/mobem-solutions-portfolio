"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Mail } from "lucide-react"
import { CHECKLISTS, getChecklist } from "@/lib/checklists"
import { trackConversion } from "@/lib/track"
import { cn } from "@/lib/utils"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SHORT: Record<string, string> = { "organismes-de-formation": "Formation", "courtiers-assurance": "Courtage", "cabinets-comptables": "Comptabilité" }
/** Tâches affichées : 3 lisibles, les suivantes floutées pour donner envie de recevoir la liste complète. */
const VISIBLE = 3
const SHOWN = 6

/**
 * Checklist « 10 tâches à automatiser » envoyée par e-mail (PDF en pièce jointe).
 * Sans `trade`, le visiteur choisit son métier. `compact` pour la colonne des articles.
 */
export function ChecklistOffer({ trade, compact, className }: { trade?: string; compact?: boolean; className?: string }) {
  const [chosen, setChosen] = useState(trade ?? CHECKLISTS[0].trade)
  const [email, setEmail] = useState("")
  const [trap, setTrap] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")
  const [sentTo, setSentTo] = useState("")
  const [error, setError] = useState("")
  const emailId = useId()
  const c = getChecklist(chosen)!
  const subtitle = c.title.replace(/^10\s+/, "")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) return setError("Indiquez une adresse e-mail valide.")
    setError("")
    setStatus("sending")
    try {
      const res = await fetch("/api/checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), trade: chosen, page: window.location.pathname, url: trap }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus("idle")
        return setError(json.error || "L'envoi n'a pas fonctionné. Réessayez dans un instant.")
      }
    } catch {
      setStatus("idle")
      return setError("L'envoi n'a pas fonctionné. Vérifiez votre connexion et réessayez.")
    }
    setSentTo(email.trim())
    trackConversion("Checklist demandée", { source: c.title })
    setStatus("done")
  }

  const form =
    status === "done" ? (
      <p className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-ink" role="status">
        <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
        <span>
          C&apos;est envoyé à <strong className="font-semibold">{sentTo}</strong>. La checklist arrive dans quelques instants ; pensez à regarder vos indésirables.
        </span>
      </p>
    ) : (
      <form onSubmit={submit} noValidate>
        {!trade && (
          <fieldset className="mb-3 min-w-0">
            <legend className="sr-only">Votre métier</legend>
            <div className="flex flex-wrap gap-2">
              {CHECKLISTS.map((x) => (
                <button
                  key={x.trade}
                  type="button"
                  aria-pressed={chosen === x.trade}
                  onClick={() => setChosen(x.trade)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors",
                    chosen === x.trade ? "bg-ink text-white" : "bg-paper text-ink ring-1 ring-inset ring-ink/10 hover:bg-butter"
                  )}
                >
                  {SHORT[x.trade]}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        <label htmlFor={emailId} className="sr-only">
          Votre adresse e-mail
        </label>
        <div className={cn("flex flex-col gap-2", !compact && "sm:flex-row sm:rounded-full sm:bg-paper sm:p-1.5 sm:ring-1 sm:ring-ink/10 sm:focus-within:ring-brand")}>
          <span className={cn("flex h-12 items-center gap-2.5 rounded-full bg-paper px-5 ring-1 ring-ink/10 focus-within:ring-brand", !compact && "sm:h-11 sm:flex-1 sm:ring-0")}>
            <Mail className="h-4 w-4 shrink-0 text-ink-4" aria-hidden="true" />
            <input
              id={emailId}
              type="email"
              autoComplete="email"
              placeholder="vous@entreprise.fr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError("")
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${emailId}-err` : undefined}
              className="w-full min-w-0 bg-transparent text-[15px] text-ink placeholder:text-ink-4 focus:outline-none"
            />
          </span>
          <button type="submit" disabled={status === "sending"} className={cn("btn-primary shrink-0 disabled:opacity-60", !compact && "sm:h-11")}>
            {status === "sending" ? "Envoi…" : "Recevoir par e-mail"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {/* Champ piège pour les robots */}
        <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden="true" />
        {error && (
          <p id={`${emailId}-err`} className="mt-2 text-[13.5px] font-medium text-brand">
            {error}
          </p>
        )}
        <p className="mt-2.5 text-[12px] leading-[1.5] text-ink-3">
          Envoyée directement par e-mail, en PDF. Pas de newsletter, pas de revente.{" "}
          <Link href="/confidentialite" className="underline underline-offset-2 hover:text-ink">
            Confidentialité
          </Link>
        </p>
      </form>
    )

  if (compact) {
    return (
      <div className={cn("rounded-lg bg-butter p-6", className)}>
        <p className="flex items-end gap-3">
          <span className="font-display text-[64px] font-[400] leading-[0.8] tracking-[-0.05em] text-ink">10</span>
          <span className="pb-0.5 text-[12.5px] font-semibold text-ink/70">Checklist gratuite</span>
        </p>
        <p className="mt-3 font-display text-[19px] font-[450] leading-[1.2] text-ink">{subtitle}</p>
        <div className="mt-4">{form}</div>
      </div>
    )
  }

  return (
    <div className={cn("rounded-[28px] bg-butter px-6 py-8 sm:px-10 lg:py-10", className)}>
      <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-12 [&>*]:min-w-0">
        <div>
          <p className="font-display text-[96px] font-[400] leading-[0.8] tracking-[-0.05em] text-ink lg:text-[128px]">10</p>
          <h2 className="mt-3 font-display text-[24px] font-[450] leading-[1.15] text-ink text-balance lg:text-[26px]">{subtitle}</h2>
          <p className="mt-3 text-[14.5px] leading-[1.6] text-ink/75">
            Les {VISIBLE} premières sont ici. La liste complète, avec le signe qui ne trompe pas, arrive dans votre boîte mail.
          </p>
        </div>
        <div>
          <ol className="grid gap-x-8 sm:grid-cols-2">
            {c.items.slice(0, SHOWN).map((it, i) => (
              <li
                key={it.task}
                className={cn("flex gap-3 border-t border-ink/15 py-3", i >= VISIBLE && "select-none blur-[5px] max-sm:hidden")}
                aria-hidden={i >= VISIBLE || undefined}
              >
                <span className="w-5 shrink-0 font-display text-[16px] text-brand">{i + 1}</span>
                <span className="text-[14.5px] font-medium leading-[1.4] text-ink">{it.task}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-[20px] bg-cream p-4 sm:p-5">{form}</div>
        </div>
      </div>
    </div>
  )
}
