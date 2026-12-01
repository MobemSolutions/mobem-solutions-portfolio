"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Download, FileText } from "lucide-react"
import { CHECKLISTS, getChecklist } from "@/lib/checklists"
import { getTrade } from "@/lib/automation-content"
import { trackConversion } from "@/lib/track"
import { cn } from "@/lib/utils"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Checklist « 10 tâches à automatiser » contre une adresse e-mail.
 * Sans `trade`, le visiteur choisit son métier. Le PDF reste téléchargeable même si l'e-mail ne part pas.
 */
export function ChecklistOffer({ trade, compact, className }: { trade?: string; compact?: boolean; className?: string }) {
  const [chosen, setChosen] = useState(trade ?? CHECKLISTS[0].trade)
  const [email, setEmail] = useState("")
  const [trap, setTrap] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const emailId = useId()
  const c = getChecklist(chosen)!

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
      if (res.status === 400 || res.status === 429) {
        setStatus("idle")
        return setError(json.error || "Vérifiez votre adresse e-mail.")
      }
      setSent(!!json.sent)
    } catch {
      setSent(false)
    }
    trackConversion("Checklist demandée", { source: c.title })
    setStatus("done")
  }

  const form =
    status === "done" ? (
      <div className="flex flex-col gap-4" role="status">
        <p className="flex items-start gap-2.5 text-[15.5px] leading-[1.55] text-ink">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
          {sent ? "C'est envoyé. Vous pouvez aussi la télécharger tout de suite :" : "La voici, à télécharger tout de suite :"}
        </p>
        <a href={c.file} download className="btn-primary self-start max-sm:w-full">
          <Download className="h-4 w-4" aria-hidden="true" />
          Télécharger le PDF
        </a>
      </div>
    ) : (
      <form onSubmit={submit} noValidate className="flex flex-col gap-3">
        {!trade && (
          <fieldset>
            <legend className="text-[14px] font-semibold text-ink">Votre métier</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {CHECKLISTS.map((x) => (
                <button
                  key={x.trade}
                  type="button"
                  aria-pressed={chosen === x.trade}
                  onClick={() => setChosen(x.trade)}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors",
                    chosen === x.trade ? "bg-ink text-white" : "bg-paper text-ink ring-1 ring-ink/10 hover:bg-butter"
                  )}
                >
                  {getTrade(x.trade)?.navLabel}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        <label htmlFor={emailId} className="text-[14px] font-semibold text-ink">
          Votre adresse e-mail
        </label>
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
          className="h-12 rounded-md border border-line bg-paper px-4 text-[15px] text-ink placeholder:text-ink-4 focus:border-brand focus:outline-none"
        />
        {/* Champ piège pour les robots */}
        <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden="true" />
        {error && (
          <p id={`${emailId}-err`} className="text-[13.5px] font-medium text-brand">
            {error}
          </p>
        )}
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">
          {status === "sending" ? "Envoi…" : "Recevoir la checklist"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="text-[12px] leading-[1.5] text-ink-3">
          Envoyée par e-mail, avec au plus un message pour savoir si elle vous a servi. Pas de newsletter, pas de revente.{" "}
          <Link href="/confidentialite" className="underline underline-offset-2 hover:text-ink">
            Confidentialité
          </Link>
        </p>
      </form>
    )

  if (compact) {
    return (
      <div className={cn("rounded-lg bg-lavender p-6", className)}>
        <p className="flex items-center gap-2 text-[13px] font-semibold text-ink/70">
          <FileText className="h-4 w-4" aria-hidden="true" />
          Checklist gratuite · PDF
        </p>
        <p className="mt-2 font-display text-[20px] font-[450] leading-[1.2] text-ink">{c.title}</p>
        <div className="mt-4">{form}</div>
      </div>
    )
  }

  return (
    <div className={cn("grid gap-8 rounded-[28px] bg-lavender p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14", className)}>
      <div>
        <p className="flex items-center gap-2 text-[13.5px] font-semibold text-ink/70">
          <FileText className="h-4 w-4" aria-hidden="true" />
          Checklist gratuite · PDF d&apos;une page
        </p>
        <h2 className="type-section mt-3 max-w-[20ch] text-ink text-balance">{c.title}</h2>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.65] text-ink/80">{c.subtitle}</p>
        <ul className="mt-6 flex flex-col gap-2.5">
          {c.items.slice(0, 3).map((item) => (
            <li key={item.task} className="flex items-start gap-2.5 text-[15px] font-medium text-ink">
              <span className="mt-0.5 h-4 w-4 shrink-0 rounded-[4px] border-2 border-ink/30" aria-hidden="true" />
              {item.task}
            </li>
          ))}
          <li className="pl-[26px] text-[14.5px] text-ink/65">… et 7 autres, avec le signe qui montre qu&apos;elles valent la peine.</li>
        </ul>
      </div>
      <div className="self-center rounded-lg bg-cream p-5 sm:p-7">{form}</div>
    </div>
  )
}
