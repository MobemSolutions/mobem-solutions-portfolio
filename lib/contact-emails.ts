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
  return first ? `${first}, votre demande s\u2019est bien envolée` : "Votre demande s\u2019est bien envolée"
}

function recap(d: ContactPayload) {
  const lines: [string, string][] = [["Métier", d.sector || ""], ["Tâches", d.tasks.join(", ")], ["Temps passé par semaine", d.hours || ""]]
  return lines.filter(([, v]) => v)
}

/** Numéro et horodatage du récépissé (heure de Paris). */
export function receiptMeta(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", year: "2-digit", month: "2-digit", day: "numeric", hour: "2-digit", minute: "2-digit" })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  )
  const day = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", day: "numeric", month: "short" }).format(now)
  return { number: `${parts.year}${parts.month}-${String(now.getTime() % 10000).padStart(4, "0")}`, when: `${day} à ${parts.hour}h${parts.minute}` }
}

export function confirmationEmail(d: ContactPayload, meta = receiptMeta()) {
  // Récépissé aux couleurs de la nouvelle direction artistique : sphères pastel en fond (image, avec un crème uni
  // pour les messageries qui ignorent les fonds), illustration de l'avion en papier, cases pastel, signature manuscrite.
  const K = { cream: "#fbf7f0", ink: "#2b211a", ink2: "#5f5348", ink3: "#8a8175", dash: "#d9cbb8", brand: "#b91e2b", butter: "#f7e4a6", peach: "#f6cdb7", lavender: "#ddd6f6", sage: "#d2e3c8" }
  const SERIF = "Georgia,'Times New Roman',serif"
  const first = esc(firstNameOf(d))
  const tile = (label: string, value: string, bg: string) =>
    `<td width="50%" style="padding:4px;vertical-align:top">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tr><td class="m-tile" style="background:${bg};border-radius:16px;padding:14px 16px 15px">
        <p style="margin:0;font-family:${FONT};font-size:12px;color:${K.ink2}">${label}</p>
        <p class="m-val" style="margin:5px 0 0;font-family:${SERIF};font-size:17px;line-height:1.25;color:${K.ink}">${value}</p>
      </td></tr></table>
    </td>`
  const tiles: [string, string, string][] = [
    ["Reçue le", esc(meta.when).replace(" à ", "&nbsp;à&nbsp;"), K.butter],
    ["Votre métier", esc(d.sector || "Non précisé"), K.peach],
    ["La tâche", esc(d.tasks.join(", ") || "Non précisée"), K.lavender],
    ["Temps perdu", esc(d.hours ? `${d.hours} / sem.` : "Non précisé").replace(/ h /g, "&nbsp;h "), K.sage],
  ]
  const grid = [0, 2].map((i) => `<tr>${tile(...tiles[i])}${tile(...tiles[i + 1])}</tr>`).join("")
  const BG = `${SITE}/email/fond-spheres.jpg`

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><style>
@media only screen and (max-width:520px){
  .m-wrap{padding:18px 8px 22px !important}
  .m-card{padding:18px 14px 22px !important}
  .m-ill{width:128px !important;height:128px !important}
  .m-h1{font-size:24px !important}
  .m-lead{font-size:14px !important;margin-bottom:14px !important}
  .m-tile{padding:11px 12px 12px !important}
  .m-val{font-size:15px !important}
  .m-band{padding:12px 14px !important;font-size:13px !important}
  .m-bandv{padding:12px 14px !important;font-size:15.5px !important}
  .m-text{font-size:14.5px !important;line-height:1.6 !important}
}
</style><title>Votre demande s'est bien envolée</title></head>
<body style="margin:0;padding:0;background:${K.cream}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">Merci${first ? ` ${first}` : ""}, réponse sous 24 heures ouvrées.</div>
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" background="${BG}" bgcolor="${K.cream}" style="background:${K.cream} url('${BG}') center top / cover no-repeat"><tr><td class="m-wrap" align="center" style="padding:44px 14px 36px">

  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:500px;background:#ffffff;border:1.5px dashed ${K.dash};border-radius:24px"><tr><td class="m-card" style="padding:26px 26px 30px">

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tr>
      <td style="padding:0 5px"><a href="${SITE}" style="text-decoration:none"><img src="${SITE}/email/logo-couleur.png" width="96" height="19" alt="mobem" style="display:block;border:0;width:96px;height:19px"></a></td>
      <td align="right" style="padding:0 5px"><span style="display:inline-block;background:${K.cream};border-radius:999px;padding:5px 11px;font-family:${FONT};font-size:12px;color:${K.ink2}">n°&nbsp;${esc(meta.number)}</span></td>
    </tr></table>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tr><td align="center" style="padding:14px 0 0">
      <img src="${SITE}/email/envole.png" width="190" height="190" alt="" class="m-ill" style="display:block;border:0;width:190px;height:190px">
    </td></tr></table>

    <p class="m-h1" style="margin:4px 5px 0;text-align:center;font-family:${SERIF};font-size:30px;line-height:1.15;color:${K.ink}">Votre demande s'est bien <i style="color:${K.brand}">envolée</i>.</p>
    <p class="m-lead" style="margin:10px 5px 22px;text-align:center;font-family:${FONT};font-size:15px;line-height:1.6;color:${K.ink2}">Elle vient d'atterrir chez moi. Voici ce que j'ai bien noté&nbsp;:</p>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">${grid}</table>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin:8px 0 0"><tr><td style="padding:0 4px">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${K.ink};border-radius:16px"><tr>
        <td class="m-band" style="padding:15px 18px;font-family:${FONT};font-size:14px;color:#efe7dc;white-space:nowrap">Ma réponse</td>
        <td class="m-bandv" align="right" style="padding:15px 18px;font-family:${SERIF};font-size:18px;color:${K.butter};white-space:nowrap"><i>sous 24&nbsp;h ouvrées</i></td>
      </tr></table>
    </td></tr></table>

    <p class="m-text" style="margin:22px 5px 0;font-family:${FONT};font-size:15px;line-height:1.7;color:${K.ink}">Merci${first ? ` ${first}` : ""}&nbsp;! Je lis tout ça et je reviens vers vous avec une première piste. Si vous êtes pressé, <a href="${BOOKING_URL}" style="color:${K.brand}">prenez directement 20&nbsp;minutes dans mon agenda</a>&nbsp;: je vous montrerai une automatisation sur votre métier.</p>

    <p style="margin:22px 5px 0;font-family:${SERIF};font-size:28px;line-height:1;color:${K.brand}"><i>Arnaud</i></p>
    <p style="margin:6px 5px 0;font-family:${FONT};font-size:13.5px;color:${K.ink3}">Arnaud Clavier, Mobem Solutions · répondez simplement à ce message</p>

  </td></tr></table>

  <p style="margin:20px 0 0;font-family:${FONT};font-size:12px;color:${K.ink2}"><a href="${SITE}" style="color:${K.ink2};text-decoration:none;font-weight:600">mobem-solutions.com</a></p>
</td></tr></table>
</body></html>`
}

/** Version texte de la confirmation (envoyée avec la version HTML). */
export function confirmationText(d: ContactPayload, meta = receiptMeta()) {
  const first = firstNameOf(d)
  return [
    `Votre demande s'est bien envolée (n° ${meta.number}, reçue le ${meta.when}).`,
    "",
    "Ce que j'ai bien noté :",
    `- Votre métier : ${d.sector || "non précisé"}`,
    `- La tâche : ${d.tasks.join(", ") || "non précisée"}`,
    `- Temps perdu : ${d.hours ? `${d.hours} par semaine` : "non précisé"}`,
    "",
    "Ma réponse arrive sous 24 h ouvrées.",
    "",
    `Merci${first ? ` ${first}` : ""} ! Je lis tout ça et je reviens vers vous avec une première piste. Si vous êtes pressé, prenez directement 20 minutes dans mon agenda : ${BOOKING_URL}`,
    "",
    "Arnaud",
    "Arnaud Clavier, Mobem Solutions · répondez simplement à ce message",
    SITE.replace(/^https?:\/\//, ""),
  ].join("\n")
}

/* ─── Checklist téléchargeable ─────────────────────────── */

/** Partie du titre de la checklist à mettre en avant : « un cabinet comptable », « un organisme de formation »… */
const checklistAudience = (title: string) => title.replace(/^10 tâches à automatiser dans\s+/, "")

/** E-mail envoyé avec la checklist (PDF en pièce jointe), dans le même univers que la confirmation de contact. */
export function checklistEmail(c: { title: string; file: string }) {
  const K = { cream: "#fbf7f0", ink: "#2b211a", ink2: "#5f5348", ink3: "#8a8175", dash: "#d9cbb8", brand: "#b91e2b", butter: "#f7e4a6", peach: "#f6cdb7", lavender: "#ddd6f6", sage: "#d2e3c8" }
  const SERIF = "Georgia,'Times New Roman',serif"
  const BG = `${SITE}/email/fond-spheres.jpg`
  const audience = esc(checklistAudience(c.title))
  const step = (n: string, text: string) =>
    `<tr><td width="28" style="padding:6px 0;vertical-align:top;font-family:${SERIF};font-size:19px;line-height:1.2;color:${K.brand}">${n}</td>
      <td style="padding:7px 0;vertical-align:top;font-family:${FONT};font-size:14.5px;line-height:1.45;color:${K.ink}">${text}</td></tr>`

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><style>
@media only screen and (max-width:520px){
  .m-wrap{padding:18px 8px 22px !important}
  .m-card{padding:18px 14px 22px !important}
  .m-ill{width:128px !important;height:128px !important}
  .m-h1{font-size:24px !important}
  .m-lead{font-size:14px !important;margin-bottom:14px !important}
  .m-tile{padding:11px 12px 12px !important}
  .m-val{font-size:15px !important}
  .m-band{padding:12px 14px !important;font-size:13px !important}
  .m-bandv{padding:12px 14px !important;font-size:15.5px !important}
  .m-text{font-size:14.5px !important;line-height:1.6 !important}
}
</style><title>Votre checklist est arrivée</title></head>
<body style="margin:0;padding:0;background:${K.cream}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">Elle est en pièce jointe : 10 tâches à cocher, une page.</div>
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" background="${BG}" bgcolor="${K.cream}" style="background:${K.cream} url('${BG}') center top / cover no-repeat"><tr><td class="m-wrap" align="center" style="padding:44px 14px 36px">

  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:500px;background:#ffffff;border:1.5px dashed ${K.dash};border-radius:24px"><tr><td class="m-card" style="padding:26px 26px 30px">

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tr>
      <td style="padding:0 5px"><a href="${SITE}" style="text-decoration:none"><img src="${SITE}/email/logo-couleur.png" width="96" height="19" alt="mobem" style="display:block;border:0;width:96px;height:19px"></a></td>
      <td align="right" style="padding:0 5px"><span style="display:inline-block;background:${K.cream};border-radius:999px;padding:5px 11px;font-family:${FONT};font-size:12px;color:${K.ink2}">Checklist · PDF</span></td>
    </tr></table>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tr><td align="center" style="padding:12px 0 0">
      <img src="${SITE}/email/apres.png" width="190" height="190" alt="" class="m-ill" style="display:block;border:0;width:190px;height:190px">
    </td></tr></table>

    <p class="m-h1" style="margin:4px 5px 0;text-align:center;font-family:${SERIF};font-size:30px;line-height:1.15;color:${K.ink}">Votre checklist est <i style="color:${K.brand}">arrivée</i>.</p>
    <p class="m-lead" style="margin:10px 5px 22px;text-align:center;font-family:${FONT};font-size:15px;line-height:1.6;color:${K.ink2}">Les 10 tâches à automatiser dans ${audience}, sur une page, en pièce jointe.</p>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation"><tr><td style="padding:0 4px">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${K.butter};border-radius:16px"><tr><td class="m-tile" style="padding:12px 18px">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          ${step("1", "Cochez les tâches qui vous ressemblent.")}
          ${step("2", "Comptez vos cases cochées.")}
          ${step("3", "Trois ou plus&nbsp;? Il y a du temps à récupérer.")}
        </table>
      </td></tr></table>
    </td></tr></table>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin:8px 0 0"><tr><td style="padding:0 4px">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${K.ink};border-radius:16px"><tr>
        <td class="m-band" style="padding:15px 18px;font-family:${FONT};font-size:14px;color:#efe7dc;white-space:nowrap">On en parle&nbsp;?</td>
        <td class="m-bandv" align="right" style="padding:15px 18px;font-family:${SERIF};font-size:18px;white-space:nowrap"><a href="${BOOKING_URL}" style="color:${K.butter};text-decoration:none"><i>20&nbsp;minutes en visio&nbsp;&rarr;</i></a></td>
      </tr></table>
    </td></tr></table>

    <p class="m-text" style="margin:22px 5px 0;font-family:${FONT};font-size:15px;line-height:1.7;color:${K.ink}">La pièce jointe ne s'ouvre pas&nbsp;? <a href="${SITE}${c.file}" style="color:${K.brand}">La checklist est aussi ici</a>. Et si une tâche de votre quotidien n'y figure pas, répondez à ce message&nbsp;: ça m'intéresse.</p>

    <p style="margin:22px 5px 0;font-family:${SERIF};font-size:28px;line-height:1;color:${K.brand}"><i>Arnaud</i></p>
    <p style="margin:6px 5px 0;font-family:${FONT};font-size:13.5px;color:${K.ink3}">Arnaud Clavier, Mobem Solutions</p>

  </td></tr></table>

  <p style="margin:20px 0 0;font-family:${FONT};font-size:12px;line-height:1.7;color:${K.ink2}"><a href="${SITE}" style="color:${K.ink2};text-decoration:none;font-weight:600">mobem-solutions.com</a><br>
  <span style="color:${K.ink3}">Vous recevez ce message parce que vous avez demandé cette checklist. Pas de newsletter.</span></p>
</td></tr></table>
</body></html>`
}

/** Version texte du mail de la checklist. */
export function checklistText(c: { title: string; file: string }) {
  return [
    "Votre checklist est arrivée.",
    "",
    `${c.title} : elle est en pièce jointe, sur une page.`,
    "",
    "1. Cochez les tâches qui vous ressemblent.",
    "2. Comptez vos cases cochées.",
    "3. Trois ou plus ? Il y a du temps à récupérer.",
    "",
    `On en parle ? 20 minutes en visio : ${BOOKING_URL}`,
    "",
    `La pièce jointe ne s'ouvre pas ? La checklist est aussi ici : ${SITE}${c.file}`,
    "Et si une tâche de votre quotidien n'y figure pas, répondez à ce message : ça m'intéresse.",
    "",
    "Arnaud",
    "Arnaud Clavier, Mobem Solutions",
  ].join("\n")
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
