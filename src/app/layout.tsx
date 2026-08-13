import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Skillpath",
  description: "A fake learning platform with a live course catalog.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
