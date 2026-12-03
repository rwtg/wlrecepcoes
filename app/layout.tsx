import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WL Recepções e Eventos | Espaço para celebrar em Igarassu',
  description: 'Celebre momentos especiais no Espaço WL, em Igarassu: piscina, área climatizada, cozinha completa e estrutura acessível para festas e confraternizações.',
  generator: 'v0.app',
  openGraph: {
    title: 'WL Recepções e Eventos | Espaço para celebrar em Igarassu',
    description: 'Conheça o espaço WL: piscina, área climatizada e estrutura para festas em Igarassu, Pernambuco.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'WL Recepções e Eventos',
    images: [{ url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mvSNZAUT5LEAajsLoxf8zcYt2tYCZT.png', width: 1360, height: 1020, alt: 'Piscina e área coberta do Espaço WL' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WL Recepções e Eventos | Igarassu',
    description: 'Um espaço para celebrar em Igarassu, Pernambuco.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mvSNZAUT5LEAajsLoxf8zcYt2tYCZT.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#e9f1fb',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
