import Image from "next/image"
import { Boxes } from "lucide-react"
import type { ToolPage } from "@/lib/tools-content"
import { cn } from "@/lib/utils"

/** Logo de l'outil dans une pastille blanche ; pictogramme neutre si aucun logo n'est fourni. */
export function ToolMark({ tool, size = "md", className }: { tool: ToolPage; size?: "sm" | "md" | "lg"; className?: string }) {
  const box = { sm: "h-10 w-10", md: "h-14 w-14", lg: "h-20 w-20" }[size]
  const img = { sm: 22, md: 30, lg: 44 }[size]
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-2xl bg-paper shadow-[0_1px_2px_rgba(43,33,26,0.08)]", box, className)} aria-hidden="true">
      {tool.logo ? (
        <Image src={tool.logo} alt="" width={img} height={img} className="object-contain" style={{ width: img, height: img }} unoptimized />
      ) : (
        <Boxes className="h-1/2 w-1/2 text-ink-3" strokeWidth={1.75} />
      )}
    </span>
  )
}
