import type { Metadata } from "next"
import { ArrowRight, Check, Mail } from "lucide-react"
import { Header } from "@/components/header"
import { Container } from "@/components/home/primitives"
import { MobemLogo } from "@/components/ui/mobem-logo"
import { getChecklist } from "@/lib/checklists"
import { cn } from "@/lib/utils"

// Page temporaire : trois propositions de design pour la checklist (bloc du site + PDF). À supprimer après choix.
export const metadata: Metadata = { title: "Maquettes checklist", robots: { index: false, follow: false } }

const c = getChecklist("organismes-de-formation")!
const TRADES = ["Formation", "Courtage", "Comptabilité"]

function Label({ n, name, text }: { n: string; name: string; text: string }) {
  return (
    <div className="mb-6 flex flex-col gap-1 border-b border-line pb-4 sm:flex-row sm:items-baseline sm:gap-4">
      <span className="font-display text-[28px] font-[450] text-brand">Proposition {n}</span>
      <span className="text-[16px] font-semibold text-ink">{name}</span>
      <span className="text-[14.5px] text-ink-2">{text}</span>
    </div>
  )
}

/** Champ e-mail + bouton sur une seule ligne (statique, maquette). */
function InlineForm({ dark }: { dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-2 rounded-full sm:flex-row sm:p-1.5", dark ? "sm:bg-white/10" : "sm:bg-paper sm:ring-1 sm:ring-ink/10")}>
      <span
        className={cn(
          "flex h-12 flex-1 items-center gap-2.5 rounded-full px-5 text-[15px] max-sm:ring-1",
          dark ? "text-white/55 max-sm:bg-white/10 max-sm:ring-white/15" : "text-ink-4 max-sm:bg-paper max-sm:ring-ink/10"
        )}
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        vous@entreprise.fr
      </span>
      <span className={cn("inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold", dark ? "bg-butter text-ink" : "bg-brand text-white")}>
        Recevoir par e-mail
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </div>
  )
}

/* ─── A · Le document ─────────────────────────────────────────── */
function BlockA() {
  return (
    <div className="grid items-center gap-10 rounded-[28px] bg-sand px-6 py-10 sm:px-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-14">
      {/* La feuille, posée de biais */}
      <div className="relative mx-auto w-full max-w-[380px]">
        <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[3deg] rounded-[14px] bg-peach" aria-hidden="true" />
        <div className="relative -rotate-[2deg] overflow-hidden rounded-[14px] bg-paper p-6 shadow-[0_24px_50px_-28px_rgba(43,33,26,0.5)]">
          <MobemLogo className="h-4" />
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">Checklist · Formation</p>
          <p className="mt-2 font-display text-[22px] font-[450] leading-[1.12] text-ink">{c.title}</p>
          <ul className="mt-5 flex flex-col">
            {c.items.slice(0, 6).map((it, i) => (
              <li key={it.task} className="flex items-center gap-3 border-t border-line py-2.5 text-[12.5px] text-ink">
                <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border-[1.5px]", i < 2 ? "border-brand bg-brand text-white" : "border-ink/25")}>
                  {i < 2 && <Check className="h-3 w-3" strokeWidth={3.5} />}
                </span>
                {it.task}
              </li>
            ))}
          </ul>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" aria-hidden="true" />
        </div>
      </div>
      <div>
        <p className="eyebrow text-brand">Checklist gratuite</p>
        <h2 className="type-section mt-3 max-w-[18ch] text-ink text-balance">Les 10 tâches que vous pourriez ne plus faire à la main</h2>
        <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.65] text-ink-2">
          Une page à cocher, pensée pour votre métier. Trois cases cochées, et il y a du temps à récupérer.
        </p>
        <div className="mt-6 inline-flex rounded-full bg-paper p-1 ring-1 ring-ink/10">
          {TRADES.map((t, i) => (
            <span key={t} className={cn("rounded-full px-4 py-2 text-[13.5px] font-semibold", i === 0 ? "bg-ink text-white" : "text-ink-2")}>
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 max-w-[520px]">
          <InlineForm />
        </div>
        <p className="mt-3 text-[12.5px] text-ink-3">Envoyée directement dans votre boîte mail, en PDF. Pas de newsletter.</p>
      </div>
    </div>
  )
}

/* ─── B · Le bandeau sombre ─────────────────────────────────────── */
function BlockB() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-night px-6 py-10 text-white sm:px-12 lg:py-12">
      <div className="absolute -right-24 -top-32 h-64 w-64 rounded-full bg-lavender/15" aria-hidden="true" />
      <div className="absolute -bottom-32 left-[30%] h-56 w-56 rounded-full bg-butter/10" aria-hidden="true" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14">
        <div>
          <p className="flex items-center gap-2 text-[13.5px] font-semibold text-butter">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-butter font-display text-[13px] text-ink">10</span>
            Checklist gratuite · par e-mail
          </p>
          <h2 className="type-section mt-4 max-w-[22ch] text-white text-balance">10 tâches à automatiser dans votre métier</h2>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-white/70">
            {c.items.slice(0, 3).map((it) => (
              <span key={it.task} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-butter" strokeWidth={2.5} aria-hidden="true" />
                {it.task.split(" ").slice(0, 4).join(" ")}…
              </span>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-[460px]">
          <div className="mb-3 flex gap-2">
            {TRADES.map((t, i) => (
              <span key={t} className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold", i === 0 ? "bg-white text-ink" : "bg-white/10 text-white/80")}>
                {t}
              </span>
            ))}
          </div>
          <InlineForm dark />
          <p className="mt-3 text-[12.5px] text-white/55">Envoyée directement par e-mail, en PDF. Pas de newsletter.</p>
        </div>
      </div>
    </div>
  )
}

/* ─── C · La liste en aperçu ─────────────────────────────────────── */
function BlockC() {
  return (
    <div className="rounded-[28px] bg-butter px-6 py-10 sm:px-12 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
        <div className="lg:w-[300px]">
          <p className="font-display text-[120px] font-[400] leading-[0.8] tracking-[-0.05em] text-ink lg:text-[160px]">10</p>
          <h2 className="mt-4 font-display text-[28px] font-[450] leading-[1.12] text-ink">tâches à automatiser dans un organisme de formation</h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-ink/75">Les 3 premières sont ici. Les 7 autres, avec le signe qui ne trompe pas, arrivent dans votre boîte mail.</p>
        </div>
        <div>
          <ol className="grid gap-x-8 sm:grid-cols-2">
            {c.items.map((it, i) => (
              <li key={it.task} className={cn("flex gap-3 border-t border-ink/15 py-3.5", i >= 3 && "select-none blur-[5px]")} aria-hidden={i >= 3 || undefined}>
                <span className="w-5 shrink-0 font-display text-[16px] text-brand">{i + 1}</span>
                <span className="text-[14.5px] font-medium leading-[1.4] text-ink">{it.task}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-[20px] bg-cream p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap gap-2">
              {TRADES.map((t, i) => (
                <span key={t} className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold", i === 0 ? "bg-ink text-white" : "bg-paper text-ink ring-1 ring-ink/10")}>
                  {t}
                </span>
              ))}
            </div>
            <InlineForm />
            <p className="mt-3 text-[12.5px] text-ink-3">Envoyée directement par e-mail, en PDF. Pas de newsletter.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Aperçus du PDF (A4 réduit) ─────────────────────────────────── */
function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[300px] overflow-hidden rounded-[6px] shadow-[0_18px_40px_-24px_rgba(43,33,26,0.5)] ring-1 ring-ink/10" style={{ height: 424 }}>
      <div className="origin-top-left" style={{ width: 794, height: 1123, transform: "scale(0.3778)" }}>
        {children}
      </div>
    </div>
  )
}

function PdfA() {
  return (
    <Sheet>
      <div className="flex h-full flex-col bg-paper px-16 py-14 text-ink">
        <div className="flex items-center justify-between">
          <MobemLogo className="h-7" />
          <span className="text-[13px] text-ink-3">mobem-solutions.com</span>
        </div>
        <p className="mt-10 text-[14px] font-semibold uppercase tracking-[0.14em] text-brand">Checklist · Organismes de formation</p>
        <p className="mt-3 font-display text-[44px] font-[430] leading-[1.05]">{c.title}</p>
        <ol className="mt-10 flex flex-col">
          {c.items.map((it, i) => (
            <li key={it.task} className="flex gap-5 border-t border-line py-[10px]">
              <span className="mt-1 h-6 w-6 shrink-0 rounded-[6px] border-2 border-ink/30" />
              <span className="flex-1">
                <span className="block text-[17px] font-semibold">
                  <span className="mr-2 font-display text-brand">{i + 1}.</span>
                  {it.task}
                </span>
                <span className="mt-1 block text-[14.5px] italic text-ink-2">{it.sign}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-auto flex items-center justify-between border-t-2 border-ink pt-5">
          <span className="font-display text-[22px]">Votre score : ___ / 10</span>
          <span className="rounded-full bg-brand px-5 py-2.5 text-[15px] font-semibold text-white">Réserver un échange</span>
        </div>
      </div>
    </Sheet>
  )
}

function PdfB() {
  return (
    <Sheet>
      <div className="flex h-full flex-col bg-cream text-ink">
        <div className="bg-night px-16 pb-12 pt-14 text-white">
          <MobemLogo tone="creme" className="h-7" />
          <p className="mt-12 text-[15px] font-semibold text-butter">Checklist · Organismes de formation</p>
          <p className="mt-3 font-display text-[46px] font-[430] leading-[1.05]">{c.title}</p>
        </div>
        <ol className="grid grid-cols-2 gap-x-8 gap-y-6 px-16 pt-10">
          {c.items.map((it, i) => (
            <li key={it.task} className="flex gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-butter font-display text-[17px]">{i + 1}</span>
              <span>
                <span className="block text-[15.5px] font-semibold leading-[1.3]">{it.task}</span>
                <span className="mt-1 block text-[13px] leading-[1.45] text-ink-2">{it.sign}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mx-16 mb-12 mt-auto rounded-[18px] bg-butter px-7 py-6">
          <p className="font-display text-[22px]">Trois cases ou plus ? Parlons-en 20 minutes.</p>
          <p className="mt-1 text-[14px] text-ink/70">mobem-solutions.com · contact@mobem-solutions.com</p>
        </div>
      </div>
    </Sheet>
  )
}

function PdfC() {
  const tones = ["bg-butter", "bg-peach", "bg-lavender", "bg-sage", "bg-sky"]
  return (
    <Sheet>
      <div className="flex h-full flex-col bg-cream px-14 py-12 text-ink">
        <div className="flex items-end justify-between">
          <p className="font-display text-[150px] leading-[0.8] tracking-[-0.05em]">10</p>
          <MobemLogo className="mb-3 h-7" />
        </div>
        <p className="mt-5 max-w-[20ch] font-display text-[36px] font-[430] leading-[1.08]">tâches à automatiser dans un organisme de formation</p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          {c.items.map((it, i) => (
            <div key={it.task} className={cn("rounded-[16px] p-4", tones[i % 5])}>
              <div className="flex items-start justify-between gap-3">
                <span className="font-display text-[20px] text-brand">{i + 1}</span>
                <span className="h-5 w-5 rounded-[5px] border-2 border-ink/30 bg-paper/60" />
              </div>
              <p className="mt-1 text-[14.5px] font-semibold leading-[1.3]">{it.task}</p>
              <p className="mt-1 text-[12px] leading-[1.4] text-ink/70">{it.sign}</p>
            </div>
          ))}
        </div>
        <p className="mt-auto pt-6 text-center text-[14px] font-semibold text-brand">Trois cases ou plus : réservez 20 minutes sur mobem-solutions.com</p>
      </div>
    </Sheet>
  )
}

export default function MaquettesChecklist() {
  return (
    <>
      <Header />
      <main className="bg-cream pb-24 pt-28 sm:pt-36">
        <Container>
          <h1 className="type-title text-ink">Checklist : trois propositions</h1>
          <p className="type-lead mt-4 max-w-[60ch] text-ink-2">
            Pour chaque proposition : le bloc tel qu&apos;il apparaîtrait sur le site, et le PDF qui arrive par e-mail. Dans les trois cas, la checklist est
            envoyée directement à l&apos;adresse saisie.
          </p>

          {[
            { n: "A", name: "Le document", text: "On montre la feuille elle-même, posée de biais. Rassurant et concret.", block: <BlockA />, pdf: <PdfA /> },
            { n: "B", name: "Le bandeau sombre", text: "Compact, très contrasté, prend peu de place en hauteur.", block: <BlockB />, pdf: <PdfB /> },
            { n: "C", name: "La liste en aperçu", text: "Les 3 premières tâches lisibles, les 7 autres floutées : on donne envie.", block: <BlockC />, pdf: <PdfC /> },
          ].map((p) => (
            <section key={p.n} className="mt-16">
              <Label n={p.n} name={p.name} text={p.text} />
              {p.block}
              <div className="mt-6 flex flex-col items-center gap-3 rounded-[20px] bg-paper py-8 ring-1 ring-ink/5">
                <p className="text-[13.5px] font-semibold text-ink-3">Le PDF envoyé par e-mail</p>
                {p.pdf}
              </div>
            </section>
          ))}
        </Container>
      </main>
    </>
  )
}
