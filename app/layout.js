import { ClerkProvider, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import { Playfair_Display, Inter } from 'next/font/google'
import Link from 'next/link'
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

async function Navbar() {
  const { userId } = await auth()
  return (
    <nav className="border-b border-stone-200 px-6 py-4 flex justify-between items-center bg-white relative z-10">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-2xl">☕</span>
        <span className="font-playfair text-xl text-stone-800 tracking-tight">Brewsday</span>
      </Link>
      <div className="flex gap-5 items-center">
        {userId ? (
          <>
            <Link href="/profile" className="text-sm text-stone-500 hover:text-stone-800 transition-colors">My profile</Link>
            <UserButton />
          </>
        ) : (
          <>
            <SignInButton mode="modal">
              <button className="text-sm text-stone-500 hover:text-stone-800 transition-colors">Sign in</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="text-sm bg-stone-800 text-white px-4 py-1.5 rounded-full hover:bg-stone-700 transition-colors">Sign up</button>
            </SignUpButton>
          </>
        )}
      </div>
    </nav>
  )
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
        <body className="font-inter bg-stone-50 text-stone-800 antialiased">
          <Navbar />
          <main className="max-w-2xl mx-auto px-4 py-10">
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  )
}