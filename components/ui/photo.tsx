import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Photo du site (Unsplash, licence libre, étalonnée en tons chauds dans public/images).
 * Cadre au rayon des grands panneaux, recadrage par `ratio`.
 */
export function Photo({
  src,
  alt,
  ratio = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  className,
  imgClassName,
}: {
  src: string
  alt: string
  ratio?: string
  sizes?: string
  priority?: boolean
  className?: string
  imgClassName?: string
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-sand", ratio, className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
    </div>
  )
}
