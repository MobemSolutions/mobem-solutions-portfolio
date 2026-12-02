// Génère les PDF des checklists (public/checklists) à partir de /checklist-print/[métier],
// puis y ajoute de vraies cases à cocher (scripts/add-checkboxes.py, nécessite Python et pypdf).
// Usage : lancer le site (npm run dev ou start) puis `node scripts/build-checklists.mjs [url]`.
import { chromium } from "@playwright/test"
import { execFileSync } from "node:child_process"
import { writeFileSync, rmSync } from "node:fs"

const BASE = process.argv[2] ?? "http://localhost:3000"
const ITEMS = [
  ["organismes-de-formation", "10-taches-a-automatiser-organisme-de-formation"],
  ["courtiers-assurance", "10-taches-a-automatiser-cabinet-de-courtage"],
  ["cabinets-comptables", "10-taches-a-automatiser-cabinet-comptable"],
]

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } })   // A4 à 96 ppp : mêmes positions qu'à l'impression
await page.emulateMedia({ media: "print" })
for (const [trade, file] of ITEMS) {
  await page.goto(`${BASE}/checklist-print/${trade}`, { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts.ready)
  const boxes = await page.$$eval("[data-check]", (els) => els.map((e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height } }))
  const pdf = `public/checklists/${file}.pdf`
  await page.pdf({ path: pdf, format: "A4", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } })
  const tmp = `public/checklists/.${file}.json`
  writeFileSync(tmp, JSON.stringify(boxes))
  console.log("✓", file)
  execFileSync("python3", ["scripts/add-checkboxes.py", pdf, tmp], { stdio: "inherit" })
  rmSync(tmp)
}
await browser.close()
