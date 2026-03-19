import { SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import Link from 'next/link'

export default async function Navbar() {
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