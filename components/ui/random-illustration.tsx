"use client"

import { useEffect, useState } from "react"
import { Illustration } from "@/components/ui/photo"

/** Affiche une illustration tirée au hasard parmi `names`, à chaque affichage. */
export function RandomIllustration({ names, className, alt }: { names: string[]; className?: string; alt?: string }) {
  const [name, setName] = useState(names[0])
  useEffect(() => setName(names[Math.floor(Math.random() * names.length)]), [names])
  return <Illustration name={name} className={className} alt={alt} sizes="420px" />
}
