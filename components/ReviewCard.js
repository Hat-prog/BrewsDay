import * as Avatar from '@radix-ui/react-avatar'
import Image from 'next/image'
import Link from 'next/link'
import DeleteButton from './DeleteButton'

export default function ReviewCard({ review, currentUserId, showDelete, username, imageUrl }) {
  const isOwner = currentUserId === review.clerk_user_id
  const displayName = username || 'Anonymous'
  const initials = displayName.slice(0, 2).toUpperCase()

  return (
    <div className="bg-white border border-stone-100 rounded-2xl p-5 space-y-3 hover:border-stone-200 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar.Root className="w-8 h-8 rounded-full overflow-hidden bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={displayName}
                width={32}
                height={32}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <Avatar.Fallback className="text-amber-700 font-medium text-xs">
                {initials}
              </Avatar.Fallback>
            )}
          </Avatar.Root>
          <div>
            <p className="text-sm font-medium text-stone-700">{displayName}</p>
            <Link href={`/user/${review.clerk_user_id}`} className="text-xs text-stone-300 hover:text-amber-600 transition-colors">
              View profile
            </Link>
          </div>
        </div>
        <div className="flex gap-1">
          {[1,2,3,4,5].map(n => (
            <div
              key={n}
              className={`w-3 h-3 rounded-sm ${n <= review.rating ? 'bg-amber-400' : 'bg-stone-100'}`}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-playfair text-lg text-stone-800">{review.shop_name}</h3>
        {review.location && (
          <p className="text-xs text-stone-400 mt-0.5">{review.location}</p>
        )}
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">{review.body}</p>

      <div className="pt-2 border-t border-stone-50 flex justify-between items-center">
        <span className="text-xs text-stone-300">
          {new Date(review.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
        {showDelete && isOwner && <DeleteButton id={review.id} />}
      </div>
    </div>
  )
}