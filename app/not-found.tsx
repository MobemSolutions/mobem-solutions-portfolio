import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Container, Eyebrow } from "@/components/home/primitives"
import { RandomIllustration } from "@/components/ui/random-illustration"

const LOST = ["404-1", "404-2", "404-3", "404-4"]

export const metadata: Metadata = {
  title: "Page introuvable | Mobem Solutions",
  robots: { index: false },
}

const LINKS = [
  { label: "Accueil", href: "/", desc: "Vos tâches administratives tournent toutes seules" },
  { label: "Métiers", href: "/metiers", desc: "Formation, courtage, expertise comptable" },
  { label: "Méthode", href: "/methode", desc: "Diagnostiquer avant de prescrire" },
  { label: "Tarifs", href: "/#tarifs", desc: "De l'échange découverte à la maintenance" },
]

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="bg-cream pb-24 pt-32 sm:pt-40">
        <Container className="flex flex-col items-center text-center">
          <RandomIllustration names={LOST} className="mb-6 w-[240px] sm:w-[300px]" />
          <Eyebrow accent>Erreur 404</Eyebrow>
          <h1 className="type-display mt-5 max-w-[18ch] text-ink text-balance">Cette page n&apos;existe pas, ou plus.</h1>
          <p className="type-lead mt-6 max-w-[56ch] text-ink-2">
            Le lien que vous avez suivi est peut-être ancien. Voici où reprendre.
          </p>
          <ul className="mt-12 grid w-full max-w-[760px] gap-4 text-left sm:grid-cols-2">
            {LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="card-link group flex items-center justify-between gap-4 p-5">
                  <span>
                    <span className="block type-feature text-ink">{item.label}</span>
                    <span className="mt-1 block text-[14px] text-ink-2">{item.desc}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-4 transition-colors group-hover:text-brand" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Footer />
    </>
  )
}
