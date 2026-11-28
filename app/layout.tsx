import type { Metadata, Viewport } from "next"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-sans/latin-600.css"
import "@fontsource/ibm-plex-mono/latin-400.css"
import "@fontsource/ibm-plex-mono/latin-500.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Karla Brenes — Analista programadora Oracle",
  description:
    "Portafolio de Karla Tatiana Brenes Campos, analista programadora en PL/SQL y Oracle Forms en Coopealianza R.L., Pérez Zeledón, Costa Rica.",
  authors: [{ name: "Karla Tatiana Brenes Campos" }],
  creator: "Alonso Salguero Ceballos",
  openGraph: {
    title: "Karla Brenes — Analista programadora Oracle",
    description: "PL/SQL, Oracle Forms y Visual Basic .NET en sistemas financieros.",
    locale: "es_CR",
    type: "profile",
  },
}

export const viewport: Viewport = {
  themeColor: "#F3F4F1",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CR">
      <body>{children}</body>
    </html>
  )
}
