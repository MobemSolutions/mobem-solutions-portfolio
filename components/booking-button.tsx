"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { CircleCheck, Clock, MonitorPlay, X } from "lucide-react"
import { InlineWidget } from "react-calendly"
import { cn } from "@/lib/utils"
import { BOOKING_URL } from "@/lib/automation-content"

/** Le seul rendez-vous réservable : un échange de 20 minutes, avec démo sur le métier du visiteur. */
const BOOKING = {
  chip: "Échange gratuit",
  title: "Réservez votre échange de 20 minutes",
  points: [
    { Icon: Clock, text: "20 minutes, en visio" },
    { Icon: MonitorPlay, text: "Une démo en direct, sur votre métier" },
    { Icon: CircleCheck, text: "Gratuit et sans engagement" },
  ],
  next: ["Vous recevez l'invitation par e-mail", "Nous vous montrons l'automatisation adaptée à votre métier", "Une première estimation du temps récupérable"],
  iframeTitle: "Agenda de réservation de l'échange de 20 minutes",
}

interface BookingModalProps {
  open: boolean
  onClose: () => void
  email?: string
}

export function BookingModal({ open, onClose, email }: BookingModalProps) {
  const booking = BOOKING
  const [mounted, setMounted] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { onCloseRef.current = onClose }, [onClose])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current()
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  if (!mounted || !open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="absolute inset-0 bg-night/70 backdrop-blur-md animate-in fade-in-0 duration-300" onClick={onClose} aria-hidden="true" />
      <div className="relative grid max-h-[94vh] w-full max-w-[1040px] overflow-hidden rounded-lg border border-line bg-paper shadow-lg animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-500 md:grid-cols-[300px_1fr]">
        <button ref={closeRef} type="button" onClick={onClose} className="icon-control absolute right-3 top-3 z-20" aria-label="Fermer">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Récapitulatif : ce que la personne réserve et ce qui se passe ensuite */}
        <aside className="flex flex-col gap-5 bg-night p-5 text-white sm:p-7">
          <span className="eyebrow text-white/55">{booking.chip}</span>
          <h2 id="booking-modal-title" className="font-display text-[24px] font-[450] leading-[1.15] tracking-[-0.025em]">
            {booking.title}
          </h2>
          <ul className="hidden flex-col gap-3 text-[15px] md:flex">
            {booking.points.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-white/10 text-white" aria-hidden="true">
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-auto hidden border-t border-white/10 pt-5 md:block">
            <p className="eyebrow text-white/55">Ensuite</p>
            <ol className="mt-3 flex flex-col gap-2 text-[14px] leading-[1.5] text-white/85">
              {booking.next.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="type-data mt-[3px] text-brand-tint/80">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>

        {/* Agenda Calendly, avec un écran d'attente tant qu'il charge */}
        <div className="relative min-h-[560px] overflow-y-auto">
          <InlineWidget
            url={BOOKING_URL}
            prefill={email ? { email } : undefined}
            styles={{ height: "650px", minWidth: "300px" }}
            pageSettings={{ hideGdprBanner: true, primaryColor: "b91e2b", textColor: "261b07" }}
            iframeTitle={booking.iframeTitle}
            LoadingSpinner={CalendarLoading}
          />
        </div>
      </div>
    </div>,
    document.body
  )
}

/** Écran d'attente pendant le chargement de Calendly : marque animée, message explicite, squelette d'agenda. */
function CalendarLoading() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 bg-paper px-6" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4 text-center">
        <svg viewBox="0 0 48 48" fill="none" className="h-14 w-14 text-ink" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.15">
            <path d="M33 12.5L9 26.5M9 26.5L28.5 40M28.5 40L33 12.5" />
          </g>
          <circle className="loading-node" cx="33" cy="12.5" r="9" fill="currentColor" />
          <circle className="loading-node [animation-delay:200ms]" cx="9" cy="26.5" r="6.5" fill="currentColor" />
          <circle className="loading-node [animation-delay:400ms]" cx="28.5" cy="40" r="6.5" fill="currentColor" />
        </svg>
        <div>
          <p className="font-display text-[17px] font-[450] text-ink">Chargement de l&apos;agenda…</p>
          <p className="mt-1 text-[14px] text-ink-2">Les créneaux disponibles s&apos;affichent dans quelques secondes.</p>
        </div>
      </div>
      {/* Squelette d'agenda */}
      <div className="card w-full max-w-[420px] p-5" aria-hidden="true">
        <div className="loading-shimmer mb-5 h-4 w-32 rounded-full" />
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className={cn("loading-shimmer aspect-square rounded-full", i % 3 === 1 && "opacity-40")} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface BookingButtonProps {
  children?: React.ReactNode
  className?: string
  variant?: "primary" | "secondary" | "dark" | "light" | "bare"
}

const VARIANTS = { primary: "btn-primary", secondary: "btn-secondary", dark: "btn-dark", light: "btn-light", bare: "" }

/** Bouton de prise de rendez-vous : ouvre l'agenda de l'échange de 20 minutes. */
export function BookingButton({ children = "Réserver un échange de 20 min", className, variant = "primary" }: BookingButtonProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn(VARIANTS[variant], className)}>
        {children}
      </button>
      <BookingModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}

/** Mention discrète sous chaque bloc de prise de rendez-vous : Calendly et ses cookies. */
export function BookingNotice({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <p className={cn("mt-3 text-[12px] leading-[1.5]", tone === "dark" ? "text-white/55" : "text-ink-3", className)}>
      La prise de rendez-vous utilise Calendly, qui peut déposer des cookies nécessaires à son fonctionnement.{" "}
      <Link href="/confidentialite#cookies" className={cn("underline underline-offset-2", tone === "dark" ? "hover:text-white" : "hover:text-ink")}>
        En savoir plus
      </Link>
    </p>
  )
}
