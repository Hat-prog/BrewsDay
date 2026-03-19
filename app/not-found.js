import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-gray-500 mb-6">This page does not exist — maybe the café closed down.</p>
      <Link href="/" className="text-amber-600 underline">Back to the feed</Link>
    </div>
  )
}