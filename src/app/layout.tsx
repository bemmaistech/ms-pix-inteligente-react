import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Envio de Comprovante - PIX Inteligente',
  description: 'Plataforma para envio de comprovantes de pagamento PIX',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
