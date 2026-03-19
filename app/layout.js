import { ClerkProvider } from '@clerk/nextjs'
import { Playfair_Display, Inter } from 'next/font/google'
import NavBar from '@/components/NavBar'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair'
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata = {
  title: 'Brewsday',
  description: 'Honest coffee shop reviews',
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
        <body className="font-inter bg-stone-50 text-stone-800 antialiased">
          <NavBar />
          <main className="max-w-2xl mx-auto px-4 py-10">
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  )
}