import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"
import { CHECKLISTS, getChecklist } from "@/lib/checklists"
import { MOBEM_EMAIL, checklistEmail, checklistInternalEmail, checklistText } from "@/lib/contact-emails"

const Schema = z.object({
  email: z.string().trim().email().max(254),
  trade: z.enum(CHECKLISTS.map((c) => c.trade) as [string, ...string[]]),
  page: z.string().max(200).default(""),
  url: z.string().max(0).default(""),
})

const FROM_EMAIL = process.env.FROM_EMAIL ?? "Mobem Solutions <noreply@mobem-solutions.com>"
// Comme la confirmation de contact : envoyé au nom d'une personne, avec une version texte (boîte principale de Gmail)
const PERSONAL_FROM = process.env.PERSONAL_FROM_EMAIL ?? "Arnaud Clavier <arnaud.clavier@mobem-solutions.com>"
const PERSONAL_REPLY_TO = process.env.PERSONAL_REPLY_TO ?? "arnaud.clavier@mobem-solutions.com"

const hits = new Map<string, number[]>()
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

/** Lit le PDF de la checklist (chemins écrits en entier pour que le fichier soit embarqué au déploiement). */
function readPdf(trade: string) {
  switch (trade) {
    case "organismes-de-formation":
      return readFile(join(process.cwd(), "public", "checklists", "10-taches-a-automatiser-organisme-de-formation.pdf"))
    case "courtiers-assurance":
      return readFile(join(process.cwd(), "public", "checklists", "10-taches-a-automatiser-cabinet-de-courtage.pdf"))
    default:
      return readFile(join(process.cwd(), "public", "checklists", "10-taches-a-automatiser-cabinet-comptable.pdf"))
  }
}

/** Envoie la checklist par e-mail (PDF en pièce jointe) et prévient Mobem. */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local"
  if (rateLimited(ip)) return NextResponse.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429 })

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 })
  }
  // Champ piège rempli : réponse neutre, rien n'est envoyé.
  if (body && typeof body === "object" && "url" in body && (body as { url?: unknown }).url) return NextResponse.json({ success: true })

  const parsed = Schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Indiquez une adresse e-mail valide." }, { status: 400 })
  const d = parsed.data
  const c = getChecklist(d.trade)!

  const FAILED = { error: "L'envoi n'a pas fonctionné. Réessayez dans un instant ou écrivez-nous à contact@mobem-solutions.com." }
  if (!process.env.RESEND_API_KEY) {
    console.error("Checklist: RESEND_API_KEY manquante")
    return NextResponse.json(FAILED, { status: 503 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const pdf = await readPdf(d.trade)
  const sent = await resend.emails.send({
    from: PERSONAL_FROM,
    to: d.email,
    replyTo: PERSONAL_REPLY_TO,
    subject: `Votre checklist : ${c.title.charAt(0).toLowerCase()}${c.title.slice(1)}`,
    html: checklistEmail(c),
    text: checklistText(c),
    attachments: [{ filename: c.file.split("/").pop(), content: pdf }],
  })
  if (sent.error) {
    console.error("Checklist: envoi au prospect échoué", sent.error)
    return NextResponse.json(FAILED, { status: 502 })
  }
  const internal = await resend.emails.send({
    from: FROM_EMAIL,
    to: [MOBEM_EMAIL],
    replyTo: d.email,
    subject: `Checklist téléchargée — ${d.email}`,
    html: checklistInternalEmail({ email: d.email, title: c.title, page: d.page }),
  })
  if (internal.error) console.error("Checklist: notification interne échouée", internal.error)

  return NextResponse.json({ success: true })
}
