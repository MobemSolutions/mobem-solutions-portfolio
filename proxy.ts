import { NextRequest, NextResponse } from 'next/server'

const OG_CRAWLERS = [
  'facebookexternalhit', 'Twitterbot', 'LinkedInBot', 'WhatsApp',
  'TelegramBot', 'Slackbot', 'Discordbot', 'Pinterest', 'Googlebot',
  'Applebot', 'vkShare', 'W3C_Validator', 'redditbot', 'Baiduspider',
  'rogerbot', 'embedly', 'quora link preview', 'XING-contenttabreceiver',
]

// Anciennes pages de l'agence web (création de sites) : supprimées définitivement.
// Un 410 dit aux moteurs de recherche de les retirer, plus vite qu'une redirection.
const CURRENT_TRADES = ['organismes-de-formation', 'courtiers-assurance', 'cabinets-comptables', 'opengraph-image', 'twitter-image']
function isRetired(pathname: string) {
  if (/^\/(villes|realisations|newsletter|studio)(\/|$)/.test(pathname)) return true
  if (pathname === '/plan-du-site') return true
  const m = pathname.match(/^\/metiers\/([^/]+)/)
  return !!m && !CURRENT_TRADES.includes(m[1])
}

const GONE_HTML = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page supprimée · Mobem Solutions</title></head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf7f0;color:#2b211a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif">
<main style="max-width:520px;padding:32px;text-align:center"><p style="margin:0;color:#b91e2b;font-weight:600">Page supprimée</p>
<h1 style="margin:12px 0 0;font-family:Georgia,serif;font-weight:400;font-size:32px">Cette page n'existe plus.</h1>
<p style="margin:16px 0 0;line-height:1.6;color:#5f5348">Mobem Solutions automatise désormais les tâches administratives des TPE et PME.</p>
<p style="margin:24px 0 0"><a href="/" style="display:inline-block;background:#b91e2b;color:#fff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px">Découvrir le site</a></p></main></body></html>`

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (isRetired(pathname)) {
    return new NextResponse(GONE_HTML, { status: 410, headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex' } })
  }

  if (!pathname.startsWith('/opengraph-image')) return NextResponse.next()

  // Allow in non-production (dev, preview)
  if (process.env.VERCEL_ENV !== 'production') return NextResponse.next()

  const ua = req.headers.get('user-agent') ?? ''
  const isCrawler = OG_CRAWLERS.some((bot) => ua.includes(bot))

  if (isCrawler) return NextResponse.next()

  return NextResponse.redirect(new URL('/', req.url), { status: 302 })
}

export const config = {
  matcher: ['/opengraph-image', '/opengraph-image/:path*', '/metiers/:slug/:path*', '/villes/:path*', '/realisations/:path*', '/newsletter/:path*', '/studio/:path*', '/plan-du-site'],
}
