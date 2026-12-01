import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"
import { CHECKLISTS, getChecklist } from "@/lib/checklists"
import { MOBEM_EMAIL, checklistEmail, checklistInternalEmail } from "@/lib/contact-emails"

const Schema = z.object({
  email: z.string().trim().email().max(254),
  trade: z.enum(CHECKLISTS.map((c) => c.trade) as [string, ...string[]]),
  page: z.string().max(200).default(""),
  url: z.string().max(0).default(""),
})

const FROM_EMAIL = process.env.FROM_EMAIL ?? "Mobem Solutions <noreply@mobem-solutions.com>"

const hits = new Map<string, number[]>()
function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

/** Envoie la checklist par e-mail et prévient Mobem. Le PDF reste téléchargeable même si l'envoi échoue. */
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
  if (body && typeof body === "object" && "url" in body && (body as { url?: unknown }).url) return NextResponse.json({ success: true, sent: false })

  const parsed = Schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Indiquez une adresse e-mail valide." }, { status: 400 })
  const d = parsed.data
  const c = getChecklist(d.trade)!

  if (!process.env.RESEND_API_KEY) {
    console.error("Checklist: RESEND_API_KEY manquante")
    return NextResponse.json({ success: true, sent: false })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const sent = await resend.emails.send({ from: FROM_EMAIL, to: d.email, replyTo: MOBEM_EMAIL, subject: c.title, html: checklistEmail(c) })
  if (sent.error) console.error("Checklist: envoi au prospect échoué", sent.error)
  const internal = await resend.emails.send({
    from: FROM_EMAIL,
    to: [MOBEM_EMAIL],
    replyTo: d.email,
    subject: `Checklist téléchargée — ${d.email}`,
    html: checklistInternalEmail({ email: d.email, title: c.title, page: d.page }),
  })
  if (internal.error) console.error("Checklist: notification interne échouée", internal.error)

  return NextResponse.json({ success: true, sent: !sent.error })
}
