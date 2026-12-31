import '@fontsource-variable/manrope'
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chalana Shehara | Full-Stack Software Engineer, AI & ML',
  description:
    'Explore Chalana Shehara’s work in web and mobile development, AI and machine learning, from Construction Tracker and HireLens AI to Sinhala song classification and Tiny Care, an offline child health app.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}

