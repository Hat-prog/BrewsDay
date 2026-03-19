'use client'
export default function Error({ error, reset }) {
  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
      <p className="text-gray-500 mb-6">{error.message}</p>
      <button onClick={reset} className="bg-amber-600 text-white px-4 py-2 rounded">
        Try again
      </button>
    </div>
  )
}