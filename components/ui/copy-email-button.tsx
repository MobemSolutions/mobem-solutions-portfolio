"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Bouton qui copie l'adresse e-mail dans le presse-papiers et le montre clairement :
 * le bouton passe au vert avec une coche, et une bulle « Adresse copiée » apparaît au-dessus.
 * Si la copie est impossible (navigateur ancien, page non sécurisée), il ouvre la messagerie.
 */
export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2600)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <span className="relative inline-flex max-sm:w-full">
      <button
        type="button"
        onClick={copy}
        title="Copier l'adresse e-mail"
        className={cn(
          "btn-secondary transition-[background-color,color,box-shadow] duration-300 max-sm:w-full max-sm:whitespace-normal",
          copied && "!bg-sage !text-ink !ring-sage",
          className
        )}
      >
        {copied ? (
          <Check className="h-4 w-4 shrink-0 text-brand animate-in zoom-in-50 duration-300" strokeWidth={3} aria-hidden="true" />
        ) : (
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        {email}
        <Copy className={cn("h-3.5 w-3.5 shrink-0 opacity-50", copied && "hidden")} aria-hidden="true" />
      </button>
      {/* Bulle de confirmation */}
      <span
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-none absolute -top-11 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-md transition-all duration-300",
          copied ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        )}
      >
        {copied && (
          <>
            <Check className="h-3.5 w-3.5 text-butter" strokeWidth={3} aria-hidden="true" />
            Adresse copiée dans le presse-papiers
          </>
        )}
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-ink" aria-hidden="true" />
      </span>
    </span>
  )
}
