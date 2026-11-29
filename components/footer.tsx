import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { MobemLogo } from "@/components/ui/mobem-logo"
import { ContactButton } from "@/components/contact-form"
import { BookingButton, BookingNotice } from "@/components/booking-button"
import { TRADES, TRUST_LINE } from "@/lib/automation-content"

const navStudio = [
  { name: "Méthode", href: "/methode" },
  { name: "Exemples", href: "/#exemples" },
  { name: "Tarifs", href: "/#tarifs" },
  { name: "À propos", href: "/a-propos" },
  { name: "Questions fréquentes", href: "/#faq" },
]

const navLegal = [
  { name: "Mentions légales", href: "/mentions-legales" },
  { name: "CGV", href: "/cgv" },
  { name: "Confidentialité", href: "/confidentialite" },
]

const LINK = "self-start text-[15px] text-white/70 transition-colors hover:text-white"
const HEAD = "eyebrow text-white/60"

export function Footer() {
  return (
    <footer className="bg-night text-white" aria-label="Pied de page">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Signature */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-16">
          <p className="max-w-[16ch] font-display text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[44px]">
            Diagnostiquer avant de prescrire<span className="text-brand">.</span>
          </p>
          <div className="lg:max-w-[420px]">
            <div className="flex flex-col gap-3 sm:flex-row">
              <BookingButton />
              <ContactButton className="btn border-white/20 text-white hover:border-white/40 hover:bg-white/5">Nous écrire</ContactButton>
            </div>
            <BookingNotice tone="dark" />
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="Mobem Solutions, retour à l'accueil">
              <MobemLogo />
            </Link>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.65] text-white/65">
              Automatisation des tâches administratives pour les TPE et PME, sur leurs propres outils. Basée près de Nantes.
            </p>
          </div>

          <nav aria-label="Métiers" className="flex flex-col gap-3">
            <span className={HEAD}>Métiers</span>
            {TRADES.map((t) => (
              <Link key={t.href} href={t.href} className={LINK}>
                {t.navLabel}
              </Link>
            ))}
            <Link href="/metiers" className={LINK}>
              Tous les métiers
            </Link>
          </nav>

          <nav aria-label="Studio" className="flex flex-col gap-3">
            <span className={HEAD}>Studio</span>
            {navStudio.map((item) => (
              <Link key={item.name} href={item.href} className={LINK}>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className={HEAD}>Contact</span>
            <ContactButton className={`${LINK} text-left`}>Formulaire de contact</ContactButton>
            <a href="mailto:contact@mobem-solutions.com" className={LINK}>
              contact@mobem-solutions.com
            </a>
            <a href="https://www.linkedin.com/in/mobem-solutions-136816404/" target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-1`}>
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <span className={`${HEAD} mt-5`}>Légal</span>
            {navLegal.map((item) => (
              <Link key={item.name} href={item.href} className={LINK}>
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-6 type-caption text-white/55 sm:flex-row">
          <span>© Mobem Solutions · {new Date().getFullYear()} · Nantes</span>
          <span>{TRUST_LINE}</span>
        </div>
      </div>
    </footer>
  )
}
