import { Inter, JetBrains_Mono, Montserrat, Space_Grotesk } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' })
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Swift Digital Services | Websites and software for Nigerian businesses',
  description: 'Building fast and reliable websites and software for Nigerian businesses. Based in Kaduna, working with clients across Nigeria.',
  metadataBase: new URL('https://swiftdigitalservices.com.ng'),
  openGraph: {
    title: 'Swift Digital Services | Websites and software for Nigerian businesses',
    description: 'Building fast and reliable solutions for Nigerian businesses.',
    type: 'website',
    images: [{ url: '/swift-mark.png', alt: 'Swift Digital Services mark' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swift Digital Services | Websites and software for Nigerian businesses',
    description: 'Building fast and reliable solutions for Nigerian businesses.',
    images: ['/swift-mark.png'],
  },
  generator: 'Next.js',
  icons: {
    icon: '/swift-mark-512.png',
    apple: '/swift-mark-512.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#04070D',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${montserrat.variable} ${jetBrainsMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
