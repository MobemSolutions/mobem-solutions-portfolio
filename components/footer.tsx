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
  { name: "Ressources", href: "/ressources" },
  { name: "Outils compatibles", href: "/outils" },
  { name: "Automatisation à Nantes", href: "/automatisation-nantes" },
  { name: "À propos", href: "/a-propos" },
  { name: "Questions fréquentes", href: "/#faq" },
]

const navLegal = [
  { name: "Mentions légales", href: "/mentions-legales" },
  { name: "CGV", href: "/cgv" },
  { name: "Confidentialité", href: "/confidentialite" },
]

const LINK = "self-start text-[15px] text-ink-2 transition-colors hover:text-brand"
const HEAD = "eyebrow text-ink"

export function Footer() {
  return (
    <footer className="bg-paper text-ink" aria-label="Pied de page">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Signature */}
        <div className="flex flex-col gap-8 border-b border-line py-14 lg:flex-row lg:items-end lg:justify-between lg:py-16">
          <p className="type-section max-w-[16ch] text-balance">
            Diagnostiquer avant de prescrire<span className="text-brand">.</span>
          </p>
          <div className="lg:max-w-[420px]">
            <div className="flex flex-col gap-3 sm:flex-row">
              <BookingButton />
              <ContactButton className="btn-secondary">Nous écrire</ContactButton>
            </div>
            <BookingNotice />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center" aria-label="Mobem Solutions, retour à l'accueil">
              <MobemLogo />
            </Link>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.65] text-ink-2">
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

          <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
            <span className={HEAD}>Contact</span>
            <ContactButton className={`${LINK} text-left`}>Formulaire de contact</ContactButton>
            <a href="mailto:contact@mobem-solutions.com" className={LINK}>
              contact@mobem-solutions.com
            </a>
            <a href="https://www.linkedin.com/company/mobem-solutions" target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-1`}>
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

        <div className="flex flex-col justify-between gap-2 border-t border-line py-6 type-caption text-ink-3 sm:flex-row">
          <span>© Mobem Solutions · {new Date().getFullYear()} · Nantes</span>
          <span>{TRUST_LINE}</span>
        </div>
      </div>
    </footer>
  )
}
