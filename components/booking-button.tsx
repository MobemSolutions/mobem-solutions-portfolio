"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { CircleCheck, Clock, MonitorPlay, X } from "lucide-react"
import { InlineWidget, useCalendlyEventListener } from "react-calendly"
import { cn } from "@/lib/utils"
import { BOOKING_URL } from "@/lib/automation-content"
import { Illustration } from "@/components/ui/photo"
import { trackConversion, labelOf } from "@/lib/track"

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
  /** Bouton ou bloc d'origine, pour le suivi des conversions */
  source?: string
}

export function BookingModal({ open, onClose, email, source }: BookingModalProps) {
  const booking = BOOKING
  const [mounted, setMounted] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { onCloseRef.current = onClose }, [onClose])

  // Rendez-vous confirmé dans Calendly : c'est la conversion qui compte
  useCalendlyEventListener({ onEventScheduled: () => open && trackConversion("Rendez-vous réservé", { source }) })

  useEffect(() => {
    if (!open) return
    trackConversion("Réservation ouverte", { source })
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current()
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      <div className="relative grid max-h-[94vh] w-full max-w-[1040px] overflow-hidden rounded-[28px] bg-cream shadow-lg animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-500 md:grid-cols-[320px_1fr]">
        <button ref={closeRef} type="button" onClick={onClose} className="icon-control absolute right-3 top-3 z-20 rounded-full" aria-label="Fermer">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Récapitulatif : ce que la personne réserve et ce qui se passe ensuite */}
        <aside className="flex min-h-0 flex-col gap-5 overflow-y-auto bg-butter p-5 pb-7 text-ink sm:p-7 sm:pb-8 md:[@media(max-height:820px)]:gap-4">
          <span className="w-fit rounded-full bg-paper px-3 py-1 text-[12.5px] font-semibold text-brand">{booking.chip}</span>
          <h2 id="booking-modal-title" className="font-display text-[26px] font-[420] leading-[1.1] tracking-[-0.02em] sm:text-[30px]">
            {booking.title}
          </h2>
          <ul className="hidden flex-col gap-3 text-[15px] md:flex">
            {booking.points.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-brand" aria-hidden="true">
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <Illustration name="diagnostiquer-1" className="mx-auto hidden w-[190px] md:block [@media(max-height:820px)]:!hidden" sizes="190px" />
          <div className="mt-auto hidden border-t border-ink/10 pt-5 md:block md:[@media(max-height:820px)]:pt-4">
            <p className="text-[14px] font-semibold text-ink">Ensuite</p>
            <ol className="mt-3 flex flex-col gap-2 text-[14px] leading-[1.5] text-ink/80">
              {booking.next.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="font-display text-[16px] leading-[1.3] text-brand">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>

        {/* Agenda Calendly, avec un écran d'attente tant qu'il charge */}
        <div className="relative min-h-[560px] overflow-y-auto bg-cream">
          <InlineWidget
            url={BOOKING_URL}
            prefill={email ? { email } : undefined}
            styles={{ height: "650px", minWidth: "300px" }}
            pageSettings={{ hideGdprBanner: true, hideEventTypeDetails: true, backgroundColor: "fbf7f0", primaryColor: "b91e2b", textColor: "2b211a" }}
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
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 bg-cream px-6" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4 text-center">
        {/* Le trombone Mobem se dessine trait par trait, en boucle */}
        <svg viewBox="8 6 54 52" fill="none" className="h-14 w-14" aria-hidden="true">
          <g strokeWidth="8.5" strokeLinecap="round" stroke="#e8dfd2">
            <path d="M14 50V22a8 8 0 0 1 16 0v22" />
            <path d="M30 44a5 5 0 0 0 10 0V20" />
            <path d="M40 20a8 8 0 0 1 16 0v30" />
          </g>
          <g strokeWidth="8.5" strokeLinecap="round">
            <path className="loading-draw" pathLength="1" d="M14 50V22a8 8 0 0 1 16 0v22" stroke="#e9b99f" />
            <path className="loading-draw [animation-delay:350ms]" pathLength="1" d="M30 44a5 5 0 0 0 10 0V20" stroke="#c7bdf0" />
            <path className="loading-draw [animation-delay:700ms]" pathLength="1" d="M40 20a8 8 0 0 1 16 0v30" stroke="#b91e2b" />
          </g>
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
  const [source, setSource] = useState<string>()
  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          setSource(labelOf(e.currentTarget))
          setOpen(true)
        }}
        className={cn(VARIANTS[variant], className)}
      >
        {children}
      </button>
      <BookingModal open={open} onClose={() => setOpen(false)} source={source} />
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
