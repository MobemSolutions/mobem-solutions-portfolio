// Génère les PDF des checklists (public/checklists) à partir de /checklist-print/[métier].
// Usage : lancer le site (npm run dev ou start) puis `node scripts/build-checklists.mjs [url]`.
import { chromium } from "@playwright/test"

const BASE = process.argv[2] ?? "http://localhost:3000"
const ITEMS = [
  ["organismes-de-formation", "10-taches-a-automatiser-organisme-de-formation"],
  ["courtiers-assurance", "10-taches-a-automatiser-cabinet-de-courtage"],
  ["cabinets-comptables", "10-taches-a-automatiser-cabinet-comptable"],
]

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const page = await browser.newPage()
for (const [trade, file] of ITEMS) {
  await page.goto(`${BASE}/checklist-print/${trade}`, { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: `public/checklists/${file}.pdf`, format: "A4", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } })
  console.log("✓", file)
}
await browser.close()
