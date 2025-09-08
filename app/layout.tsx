
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NEXT LEVEL MIND Academy – Prenota il tuo posto',
  description: 'Percorso in 9 incontri per sviluppare mentalità imprenditoriale e azione.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  )
}
