import { BellRing, Layers, Network, Search, SquareCheckBig, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Plan } from "@/lib/automation-content"

/** Icône de chaque formule, dans la famille Lucide du site, posée sur une pastille bordeaux pâle. */
const ICONS: Record<Plan["icon"], LucideIcon> = {
  decouverte: Search,
  pilote: SquareCheckBig,
  pack: Layers,
  premium: Network,
  maintenance: BellRing,
}

export function PricingIcon({ name, className }: { name: Plan["icon"]; className?: string }) {
  const Icon = ICONS[name]
  return (
    <span className={cn("icon-tile", className)} aria-hidden="true">
      <Icon className="h-5 w-5" strokeWidth={1.75} />
    </span>
  )
}
