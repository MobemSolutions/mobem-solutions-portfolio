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

const TONES = {
  butter: "bg-butter",
  peach: "bg-peach",
  lavender: "bg-lavender",
  sage: "bg-sage",
  sky: "bg-sky",
  sand: "bg-sand",
}

/** Photo posée dans un cadre coloré (aplat pastel, marge intérieure), à la manière d'un tirage sur un fond de couleur. */
export function FramedPhoto({
  tone = "butter",
  className,
  ...photo
}: { tone?: keyof typeof TONES; className?: string } & Omit<Parameters<typeof Photo>[0], "className">) {
  return (
    <div className={cn("rounded-lg p-4 sm:p-6 lg:p-8", TONES[tone], className)}>
      <Photo {...photo} className="rounded-[18px] shadow-[0_18px_40px_-24px_rgba(43,33,26,0.45)]" />
    </div>
  )
}

/** Illustration dessinée (public/illustrations) : fond blanc fondu dans la couleur de la section (multiply). */
export function Illustration({ name, alt = "", className, sizes = "(min-width: 1024px) 480px, 90vw", priority }: { name: string; alt?: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-square mix-blend-multiply", className)}>
      <Image src={`/illustrations/${name}.webp`} alt={alt} fill sizes={sizes} priority={priority} className="object-contain mix-blend-multiply" />
    </div>
  )
}
