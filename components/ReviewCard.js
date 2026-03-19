import * as Avatar from '@radix-ui/react-avatar'
import Image from 'next/image'
import Link from 'next/link'
import DeleteButton from './DeleteButton'

export default function ReviewCard({ review, currentUserId, showDelete, username, imageUrl }) {
  const isOwner = currentUserId === review.clerk_user_id
  const displayName = username ? username : 'Anonymous'
  const initials = displayName.slice(0, 2).toUpperCase()

  // Keep formatting logic separate so the JSX stays easy to read.
  const formattedDate = new Date(review.created_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  // Supabase sometimes returns numeric columns as strings; coerce safely.
  const ratingNumber = Number(review.rating)
  const rating = Number.isFinite(ratingNumber) ? ratingNumber : 0

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <Avatar.Root className="w-8 h-8 rounded-full overflow-hidden bg-amber-50 border border-amber-100 shrink-0 flex items-center justify-center">
            {imageUrl ? (
              <Image src={imageUrl} alt={displayName} width={32} height={32} className="object-cover" />
            ) : (
              <Avatar.Fallback className="text-amber-700 text-xs font-medium">
                {initials}
              </Avatar.Fallback>
            )}
          </Avatar.Root>
          <div>
            <p className="text-sm font-medium text-stone-700">{displayName}</p>
            <Link href={`/user/${review.clerk_user_id}`} className="text-xs text-stone-300 hover:text-amber-600">
              View profile →
            </Link>
          </div>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, index) => {
            const starNumber = index + 1
            const starColorClass = starNumber <= rating ? 'bg-amber-400' : 'bg-stone-100'
            const starClassName = 'w-3 h-3 rounded-sm ' + starColorClass

            return <div key={starNumber} className={starClassName} />
          })}
        </div>
      </div>

      <h3 className="font-playfair text-lg text-stone-800">{review.shop_name}</h3>
      {review.location && <p className="text-xs text-stone-400 mt-0.5 mb-2">{review.location}</p>}
      <p className="text-sm text-stone-600 leading-relaxed mt-1">{review.body}</p>

      <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-50">
        <span className="text-xs text-stone-300">{formattedDate}</span>
        {showDelete && isOwner && <DeleteButton id={review.id} />}
      </div>
    </div>
  )
}