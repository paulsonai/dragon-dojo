import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '🐉 Dragon Dojo',
  description: 'Track your martial arts moves. Achieve the Glow.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
