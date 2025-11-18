import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KYC Compliance Agent',
  description: 'Comprehensive KYC compliance verification and monitoring system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-gray-50">{children}</body>
    </html>
  )
}
