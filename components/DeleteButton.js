'use client'
import { deleteReview } from '@/lib/actions'

export default function DeleteButton({ id }) {
  return (
    <form action={deleteReview.bind(null, id)}>
      <button type="submit" className="text-xs text-red-400 hover:text-red-600">
        Delete
      </button>
    </form>
  )
}