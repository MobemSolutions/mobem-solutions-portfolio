"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { TRADES } from "@/lib/automation-content"
import { BookingButton } from "@/components/booking-button"
import { MobemLogo } from "@/components/ui/mobem-logo"
import { ContactButton } from "@/components/contact-form"

const navigation = [
  { name: "Méthode", href: "/methode" },
  { name: "Métiers", href: "/metiers", children: TRADES },
  { name: "Tarifs", href: "/#tarifs" },
  { name: "Sites internet", href: "/sites-internet" },
  { name: "Ressources", href: "/ressources" },
  { name: "À propos", href: "/a-propos" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isTradesOpen, setIsTradesOpen] = useState(false)
  const tradesRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isTradesOpen) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !tradesRef.current?.contains(e.target as Node)) {
        setIsTradesOpen(false)
      }
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", close)
    }
  }, [isTradesOpen])

  useEffect(() => {
    setIsTradesOpen(false)
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Menu mobile ouvert : la page ne défile plus derrière
  useEffect(() => {
    if (!isMobileMenuOpen) return
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (pathname !== "/") return
    const target = sessionStorage.getItem("pendingScroll")
    if (!target) return
    // Pas de suppression ici : en Strict Mode l'effet tourne deux fois, et le second passage a besoin de la valeur.
    let attempts = 0
    const poll = setInterval(() => {
      const el = document.querySelector(target)
      if (el) {
        clearInterval(poll)
        sessionStorage.removeItem("pendingScroll")
        el.scrollIntoView({ behavior: "smooth" })
      } else if (++attempts >= 40) {
        clearInterval(poll)
        sessionStorage.removeItem("pendingScroll")
      }
    }, 50)
    return () => clearInterval(poll)
  }, [pathname])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const anchor = href.startsWith("/#") ? href.slice(1) : href.startsWith("#") ? href : null
    if (anchor) {
      e.preventDefault()
      if (pathname === "/") {
        document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth" })
      } else {
        sessionStorage.setItem("pendingScroll", anchor)
        router.push("/")
      }
    }
    setIsMobileMenuOpen(false)
  }

  const isActive = (href: string) => (href === "/metiers" ? pathname.startsWith("/metiers") : pathname === href)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        isScrolled || isMobileMenuOpen
          ? "bg-cream/85 shadow-[0_10px_30px_-24px_rgba(43,33,26,0.35)] backdrop-blur-md"
          : "bg-cream/0"
      )}
      role="banner"
    >
      <nav className="mx-auto max-w-[1200px] px-5 sm:px-8" aria-label="Navigation principale">
        <div className={cn("flex items-center justify-between gap-6 transition-[height] duration-300", isScrolled ? "h-[68px]" : "h-20")}>
          <Link href="/" className="flex shrink-0 items-center text-ink" aria-label="Mobem Solutions, retour à l'accueil">
            <MobemLogo className="h-[18px] sm:h-[26px]" />
          </Link>

          {/* Desktop */}
          <div className="hidden rounded-full bg-paper/80 p-1.5 shadow-[0_1px_2px_rgba(43,33,26,0.06)] ring-1 ring-ink/5 lg:flex lg:items-center lg:gap-1">
            {navigation.map((item) =>
              item.children ? (
                <div key={item.name} ref={tradesRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setIsTradesOpen((o) => !o)}
                    aria-expanded={isTradesOpen}
                    aria-controls="trades-menu"
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 type-nav xl:px-4 transition-colors hover:bg-sand hover:text-ink",
                      isTradesOpen || isActive(item.href) ? "bg-butter text-ink hover:bg-butter" : "text-ink-2"
                    )}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.name}
                    <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", isTradesOpen && "rotate-180")} aria-hidden="true" />
                  </button>
                  {isTradesOpen && (
                    <div
                      id="trades-menu"
                      className="absolute left-1/2 top-[calc(100%+16px)] w-[440px] -translate-x-1/2 overflow-hidden rounded-[24px] bg-paper p-2 shadow-lg ring-1 ring-ink/5 animate-in fade-in-0 slide-in-from-top-1 duration-200"
                    >
                      <ul>
                        {item.children.map((trade, ti) => (
                          <li key={trade.href}>
                            <Link
                              href={trade.href}
                              className="group flex items-start gap-4 rounded-[18px] px-3 py-3 transition-colors hover:bg-cream"
                            >
                              <span className={cn("mt-0.5 h-9 w-9 shrink-0 rounded-full", ["bg-butter", "bg-lavender", "bg-peach"][ti % 3])} aria-hidden="true" />
                              <span className="flex-1">
                                <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                                  {trade.navLabel}
                                  {trade.priority && <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-semibold text-brand">Priorité</span>}
                                </span>
                                <span className="mt-1 block text-[13.5px] leading-[1.45] text-ink-2">{trade.menuText}</span>
                              </span>
                              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-4 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={item.href}
                        className="mt-1 flex items-center justify-between rounded-[18px] bg-sand px-4 py-3 type-meta text-ink-2 transition-colors hover:text-ink"
                      >
                        Tous les métiers, et les TPE-PME de 2 à 50 personnes
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3 py-2 type-nav xl:px-4 transition-colors hover:bg-sand hover:text-ink",
                    isActive(item.href) ? "bg-butter text-ink hover:bg-butter" : "text-ink-2"
                  )}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          <div className="hidden lg:flex lg:items-center lg:gap-5">
            <ContactButton className="type-nav whitespace-nowrap rounded-full px-3 py-2 text-ink max-xl:hidden transition-colors hover:text-brand">Nous écrire</ContactButton>
            <BookingButton className="btn-sm">Réserver un échange</BookingButton>
          </div>

          {/* Mobile : CTA toujours visible, menu à côté */}
          <div className="flex items-center gap-2 lg:hidden">
            <BookingButton className="btn-sm max-[359px]:hidden">Réserver</BookingButton>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((o) => !o)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className="icon-control rounded-full border-0 bg-paper shadow-[0_1px_2px_rgba(43,33,26,0.08)]"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Menu mobile : panneau plein écran sous la barre */}
      <div
        id="mobile-menu"
        hidden={!isMobileMenuOpen}
        className="h-[calc(100dvh-68px)] overflow-y-auto bg-cream lg:hidden"
      >
        <div className="mx-auto flex min-h-full max-w-[1200px] flex-col px-5 pb-8 pt-4 animate-in fade-in-0 slide-in-from-top-2 duration-300 sm:px-8">
          <ul className="flex flex-col">
            {navigation.map((item) => (
              <li key={item.name} className="border-b border-ink/10">
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-display text-[26px] font-[450] tracking-[-0.015em] text-ink"
                >
                  {item.name}
                  <ArrowRight className="h-5 w-5 text-ink-4" aria-hidden="true" />
                </Link>
                {item.children && (
                  <ul className="-mt-1 flex flex-col gap-0.5 pb-4">
                    {item.children.map((trade) => (
                      <li key={trade.href}>
                        <Link href={trade.href} className="flex items-center gap-2 py-1.5 text-[16px] text-ink-2">
                          <span className="h-px w-3 bg-line-2" aria-hidden="true" />
                          {trade.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <BookingButton className="w-full">Réserver un échange de 20 min</BookingButton>
            <ContactButton className="btn-secondary w-full">Nous écrire</ContactButton>
          </div>
        </div>
      </div>
    </header>
  )
}
