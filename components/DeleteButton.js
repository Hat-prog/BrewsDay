'use client'
import { deleteReview } from '@/lib/actions'

export default function DeleteButton({ id }) {
  const deleteAction = deleteReview.bind(null, id)

  return (
    <form action={deleteAction}>
      <button type="submit" className="text-xs text-red-400 hover:text-red-600">
        Delete
      </button>
    </form>
  )
}