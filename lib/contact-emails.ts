// Gabarits HTML des e-mails du formulaire de contact (notification interne et confirmation au prospect).
// Tableaux et styles en ligne : seule mise en page fiable dans les clients mail.
import { BOOKING_URL } from "@/lib/automation-content"
import type { ContactPayload } from "@/lib/contact-options"

export const MOBEM_EMAIL = "contact@mobem-solutions.com"

const C = {
  blue: "#b91e2b",
  ink: "#261b07",
  charcoal: "#61594a",
  muted: "#736d61",
  border: "#e3dfd5",
  tint: "#f7e6e4",
  canvas: "#f8f7f5",
  paper: "#ffffff",
}

function esc(str: string) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
}

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

// Les images d'e-mail doivent être servies en PNG par une URL publique (les clients mail bloquent le SVG).
const SITE = process.env.APP_URL ?? "https://mobem-solutions.com"

function layout(inner: string, preheader: string, footnote = "Vous recevez cet e-mail suite à votre demande sur mobem-solutions.com.") {
  return `
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${preheader}</div>
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.canvas};padding:40px 16px;font-family:${FONT}">
    <tbody><tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:560px;background:#ffffff;border-radius:16px;border:1px solid ${C.border}">
        <tbody>
          <tr><td align="center" style="padding:32px 32px 4px">
            <a href="${SITE}" style="text-decoration:none">
              <img src="${SITE}/email/logo-black.png" width="165" height="32" alt="Mobem Solutions" style="display:block;border:0;outline:none;height:32px;width:165px" />
            </a>
          </td></tr>
          ${inner}
        </tbody>
      </table>
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:560px"><tbody><tr><td align="center" style="padding:24px 16px 0;font-size:12px;line-height:1.7;color:${C.muted}">
        <a href="${SITE}" style="color:${C.ink};text-decoration:none;font-weight:600">mobem-solutions.com</a>
        &nbsp;·&nbsp;
        <a href="mailto:${MOBEM_EMAIL}" style="color:${C.ink};text-decoration:none">${MOBEM_EMAIL}</a>
        &nbsp;·&nbsp;
        <a href="https://www.linkedin.com/company/mobem-solutions" style="color:${C.ink};text-decoration:none">LinkedIn</a>
        <br />Vos outils restent les vôtres. Hébergé en Europe, chez nous ou chez vous.
        <br />${footnote}
      </td></tr></tbody></table>
    </td></tr></tbody>
  </table>`
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid ${C.border};font-size:12px;color:${C.muted};width:150px;vertical-align:top">${label}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${C.border};font-size:14px;color:${C.ink}">${value}</td>
  </tr>`
}

const list = (items: string[]) => (items.length ? items.map(esc).join(", ") : "Non précisé")
const orDash = (v: string) => (v ? esc(v) : "Non précisé")

/** Notification envoyée à Mobem Solutions. */
export function internalEmail(d: ContactPayload) {
  const name = esc(d.name)
  const firstName = esc(d.name.split(" ")[0])
  return layout(`
        <tr><td align="center" style="padding:24px 32px 8px">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.muted}">Nouvelle demande</p>
          <h1 style="margin:0;font-size:24px;font-weight:700;color:${C.ink};letter-spacing:-0.4px">${name}${d.company ? ` · ${esc(d.company)}` : ""}</h1>
          <p style="margin:12px 0 0"><a href="mailto:${esc(d.email)}" style="display:inline-block;background:${C.blue};color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:10px 18px;border-radius:999px">Répondre à ${firstName}</a></p>
        </td></tr>
        <tr><td style="padding:16px 32px 8px">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tbody>
            ${row("E-mail", `<a href="mailto:${esc(d.email)}" style="color:${C.blue};text-decoration:none">${esc(d.email)}</a>`)}
            ${d.phone ? row("Téléphone", esc(d.phone)) : ""}
            ${row("Métier", esc(d.sector))}
            ${row("Taille de l'équipe", orDash(d.teamSize))}
            ${row("Tâches à automatiser", list(d.tasks))}
            ${row("Temps perdu / semaine", orDash(d.hours))}
            ${row("Outils utilisés", list(d.tools))}
            ${row("Échéance", orDash(d.timing))}
            ${row("Site internet", d.website ? "Oui, intéressé(e)" : "Non")}
          </tbody></table>
        </td></tr>
        ${
          d.message
            ? `<tr><td style="padding:16px 32px 28px">
          <p style="margin:0 0 8px;font-size:12px;color:${C.muted}">La tâche qui fait le plus perdre de temps</p>
          <div style="background:${C.canvas};border-radius:12px;padding:16px 18px">
            <p style="margin:0;font-size:14px;line-height:1.7;color:${C.ink};white-space:pre-wrap">${esc(d.message)}</p>
          </div>
        </td></tr>`
            : `<tr><td style="padding:0 0 20px"></td></tr>`
        }
      `, `${esc(d.sector)} · ${list(d.tasks)}`, "Notification interne · formulaire de contact de mobem-solutions.com")
}

/**
 * Confirmation envoyée au prospect.
 * Volontairement écrite comme un e-mail personnel (pas d'image, pas de bouton, pas de mise en page en blocs) :
 * c'est ce qui aide Gmail à la classer dans la boîte principale plutôt que dans « Promotions ».
 */
const firstNameOf = (d: ContactPayload) => d.name.trim().split(/\s+/)[0] || ""

export function confirmationSubject(d: ContactPayload) {
  const first = firstNameOf(d)
  return first ? `${first}, votre demande est bien arrivée` : "Votre demande est bien arrivée"
}

function recap(d: ContactPayload) {
  const lines: [string, string][] = [["Métier", d.sector || ""], ["Tâches", d.tasks.join(", ")], ["Temps passé par semaine", d.hours || ""]]
  return lines.filter(([, v]) => v)
}

export function confirmationEmail(d: ContactPayload) {
  const first = esc(firstNameOf(d))
  const P = `margin:0 0 16px`
  const items = recap(d)
    .map(([k, v]) => `<li style="margin:0 0 4px"><span style="color:${C.muted}">${k} :</span> ${esc(v)}</li>`)
    .join("")
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0">
<div style="max-width:560px;padding:24px 20px;font-family:${FONT};font-size:15px;line-height:1.65;color:${C.ink}">
  <p style="${P}">Bonjour${first ? ` ${first}` : ""},</p>
  <p style="${P}">Merci pour votre message, je l'ai bien reçu. Je le lis en détail et je reviens vers vous <strong>sous 24&nbsp;heures ouvrées</strong>, avec une première idée de ce que l'on pourrait automatiser chez vous.</p>
  <p style="${P}">Si vous préférez en parler de vive voix, vous pouvez aussi choisir directement un créneau de 20&nbsp;minutes en visio : <a href="${BOOKING_URL}" style="color:${C.blue}">réserver un échange</a>. Je vous montrerai une automatisation adaptée à votre métier.</p>
  ${items ? `<p style="margin:0 0 6px">Pour mémoire, voici ce que vous m'avez indiqué :</p><ul style="margin:0 0 16px;padding-left:20px">${items}</ul>` : ""}
  <p style="${P}">Un détail à ajouter ? Répondez simplement à ce message, il arrive directement chez moi.</p>
  <p style="margin:24px 0 0">À très vite,</p>
  <p style="margin:4px 0 0"><strong>Arnaud Clavier</strong><br>
  <span style="color:${C.muted};font-size:13.5px">Mobem Solutions · Automatisation des tâches administratives<br>
  <a href="${SITE}" style="color:${C.muted}">mobem-solutions.com</a></span></p>
</div>
</body></html>`
}

/** Version texte de la confirmation (envoyée avec la version HTML). */
export function confirmationText(d: ContactPayload) {
  const first = firstNameOf(d)
  const items = recap(d).map(([k, v]) => `- ${k} : ${v}`).join("\n")
  return [
    `Bonjour${first ? ` ${first}` : ""},`,
    "",
    "Merci pour votre message, je l'ai bien reçu. Je le lis en détail et je reviens vers vous sous 24 heures ouvrées, avec une première idée de ce que l'on pourrait automatiser chez vous.",
    "",
    `Si vous préférez en parler de vive voix, vous pouvez aussi choisir directement un créneau de 20 minutes en visio : ${BOOKING_URL}`,
    ...(items ? ["", "Pour mémoire, voici ce que vous m'avez indiqué :", items] : []),
    "",
    "Un détail à ajouter ? Répondez simplement à ce message, il arrive directement chez moi.",
    "",
    "À très vite,",
    "Arnaud Clavier",
    "Mobem Solutions · Automatisation des tâches administratives",
    SITE.replace(/^https?:\/\//, ""),
  ].join("\n")
}

/* ─── Checklist téléchargeable ─────────────────────────── */

/** E-mail envoyé avec la checklist (lien vers le PDF). */
export function checklistEmail(c: { title: string; file: string }) {
  const url = `${SITE}${c.file}`
  return layout(`
        <tr><td align="center" style="padding:24px 40px 0">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.muted}">Votre checklist</p>
          <h1 style="margin:0;font-size:26px;font-weight:700;line-height:1.2;color:${C.ink};letter-spacing:-0.6px">${esc(c.title)}</h1>
          <p style="margin:14px 0 0;font-size:15px;line-height:1.7;color:${C.charcoal}">
            La voici en pièce jointe. Cochez les tâches qui vous ressemblent : à partir de trois, il y a presque toujours du temps à récupérer.
          </p>
          <p style="margin:22px 0 0"><a href="${url}" style="display:inline-block;background:${C.blue};color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;padding:12px 22px;border-radius:999px">Ouvrir la checklist (PDF)</a></p>
        </td></tr>
        <tr><td style="padding:28px 32px 32px">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${C.canvas};border-radius:12px"><tbody><tr><td style="padding:20px 22px">
            <p style="margin:0;font-size:15px;font-weight:700;color:${C.ink}">Et ensuite ?</p>
            <p style="margin:8px 0 16px;font-size:14px;line-height:1.65;color:${C.charcoal}">
              Si vous voulez savoir ce que ces tâches vous coûtent et ce qu'on peut automatiser chez vous, réservez un échange de 20 minutes en visio. Gratuit et sans engagement.
            </p>
            <a href="${BOOKING_URL}" style="display:inline-block;background:${C.tint};color:${C.blue};text-decoration:none;font-size:14px;font-weight:600;padding:10px 18px;border-radius:999px">Réserver un échange</a>
          </td></tr></tbody></table>
        </td></tr>
      `, "Votre checklist en PDF, et ce qu'elle peut vous faire gagner.", "Vous recevez cet e-mail parce que vous avez demandé une checklist sur mobem-solutions.com.")
}

/** Notification interne : quelqu'un a téléchargé une checklist. */
export function checklistInternalEmail(d: { email: string; title: string; page: string }) {
  return layout(`
        <tr><td style="padding:24px 32px 28px">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.muted}">Checklist téléchargée</p>
          <h1 style="margin:0;font-size:22px;font-weight:700;color:${C.ink}">${esc(d.email)}</h1>
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:12px"><tbody>
            ${row("Checklist", esc(d.title))}
            ${row("Page", esc(d.page || "Non précisée"))}
          </tbody></table>
        </td></tr>
      `, `Checklist : ${esc(d.title)}`, "Notification interne · checklist de mobem-solutions.com")
}
