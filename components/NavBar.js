import { SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import Link from 'next/link'

export default async function Navbar() {
  const { userId } = await auth()
  return (
    <nav className="border-b px-4 py-3 flex justify-between items-center">
      <Link href="/" className="font-bold text-amber-700 text-xl">☕ Brewsday</Link>
      <div className="flex gap-4 items-center">
        {userId ? (
          <>
            <Link href="/profile" className="text-sm text-gray-600 hover:underline">My profile</Link>
            <UserButton />
          </>
        ) : (
          <>
            <SignInButton mode="modal" />
            <SignUpButton mode="modal" />
          </>
        )}
      </div>
    </nav>
  )
}