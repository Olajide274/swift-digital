import { Inter, JetBrains_Mono, Montserrat, Space_Grotesk } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' })
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Swift Digital Services | Websites and software for Nigerian businesses',
  description: 'We build websites and business systems that help your customers find you, book and pay.',
  metadataBase: new URL('https://swiftdigitalservices.com.ng'),
  other: { 'contact:email': 'info@swiftdigitalservices.com.ng' },
  openGraph: {
    title: 'Swift Digital Services | Websites and software for Nigerian businesses',
    description: 'We build websites and business systems that help your customers find you, book and pay.',
    type: 'website',
    images: [{ url: '/swift-mark.png', alt: 'Swift Digital Services mark' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swift Digital Services | Websites and software for Nigerian businesses',
    description: 'We build websites and business systems that help your customers find you, book and pay.',
    images: ['/swift-mark.png'],
  },
  generator: 'Next.js',
  icons: {
    icon: '/swift-mark-512.png',
    apple: '/swift-mark-512.png',
  },
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: '#FFFFFF',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${montserrat.variable} ${jetBrainsMono.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
