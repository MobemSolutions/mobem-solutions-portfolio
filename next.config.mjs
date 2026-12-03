/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development'

const nextConfig = {
  // Polices et logo lus par les images de partage (lib/og.tsx)
  outputFileTracingIncludes: { '/**/*': ['./assets/og/**', './public/brand/mobem-logo-horizontal-couleur.svg', './public/checklists/**'] },
  images: {
    qualities: [75, 90],
  },
  // Les anciennes pages de l'agence web (métiers × villes, réalisations, plan du site…) répondent « 410 supprimée »
  // dans proxy.ts, pour sortir au plus vite des moteurs de recherche. Ici, seulement les redirections encore utiles.
  async redirects() {
    return [
      { source: '/tarifs', destination: '/#tarifs', permanent: false },
      // L'ancien « diagnostic gratuit » est devenu l'échange découverte de 20 minutes
      { source: '/tarifs/diagnostic', destination: '/tarifs/echange-decouverte', permanent: true },
      // L'ancien blog renvoie vers les ressources
      { source: '/blog/:path*', destination: '/ressources', permanent: true },
    ]
  },
  async headers() {
    const securityHeaders = [
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    ]

    const appCsp = [
      "default-src 'self';",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://assets.calendly.com https://va.vercel-scripts.com https://vercel.live;`,
      "style-src 'self' 'unsafe-inline' https://assets.calendly.com;",
      "img-src 'self' blob: data: https://assets.calendly.com;",
      "font-src 'self' data:;",
      "connect-src 'self' *.vercel-analytics.com https://va.vercel-scripts.com https://calendly.com https://vercel.live wss://ws-us3.pusher.com;",
      "frame-src 'self' https://calendly.com https://vercel.live;",
      "worker-src 'self' blob:;",
    ].join(' ')

    return [
      // All routes — base security headers + restrictive CSP
      {
        source: '/(.*)',
        headers: [
          ...securityHeaders,
          { key: 'Content-Security-Policy', value: appCsp },
        ],
      },
    ]
  },
}

export default nextConfig;