import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Anton } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false, // mono is only used in small labels; skip the early preload
})

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const SITE_URL = 'https://sanal-dev.netlify.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // fixes the localhost og:image
  title: 'Sanal.dev',
  description:
    'Full Stack Developer with 3 years of experience building scalable web applications, ERP systems, and modern business solutions.',

  keywords: ['Sanal K', 'Full Stack Developer', 'React', 'Next.js', 'MERN', 'Dubai'],

  authors: [{ name: 'Sanal K.' }],

  alternates: { canonical: '/' },

  icons: {
    // Replace with a small square icon (32x32 / 180x180) when you have one
    icon: '/images/url-image.png',
    shortcut: '/images/url-image.png',
    apple: '/images/url-image.png',
  },

  openGraph: {
    title: 'Sanal K. — Full Stack Developer',
    description: 'Building digital experiences that make an impact.',
    type: 'website',
    url: SITE_URL,
    images: ['/images/url-image.png'], // resolved against metadataBase
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Sanal K. — Full Stack Developer',
    description: 'Building digital experiences that make an impact.',
    images: ['/images/url-image.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#07080d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // all font variables must live on <html> so :root can read them
      className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} bg-background`}
    >
      <head>
        {/* Marks returning visitors before first paint so the intro loader never flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('sanal-intro-seen')==='1'){document.documentElement.setAttribute('data-intro-seen','1')}}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}