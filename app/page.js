import { supabase } from '@/lib/supabase'
import ReviewCard from '@/components/ReviewCard'
import ReviewForm from '@/components/ReviewForm'
import { auth } from '@clerk/nextjs/server'
import { clerkClient } from '@clerk/nextjs/server'

export default async function Home() {
  const { userId } = await auth()

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false })

  const { data: users } = await supabase
    .from('users')
    .select('clerk_user_id, username')

  const reviewsList = reviews ? reviews : []

  // Turn arrays into simple lookup objects so rendering stays clean.
  const usersMap = {}
  if (users) {
    users.forEach((user) => {
      usersMap[user.clerk_user_id] = user.username
    })
  }

  const imageMap = {}
  try {
    // Collect all clerk user ids that appear in reviews.
    const clerkUserIdSet = new Set()
    reviewsList.forEach((review) => {
      if (review.clerk_user_id) {
        clerkUserIdSet.add(review.clerk_user_id)
      }
    })

    const clerkUserIds = Array.from(clerkUserIdSet)
    if (clerkUserIds.length > 0) {
      const client = await clerkClient()
      const { data: clerkUsers } = await client.users.getUserList({ userId: clerkUserIds })

      if (clerkUsers) {
        clerkUsers.forEach((clerkUser) => {
          imageMap[clerkUser.id] = clerkUser.imageUrl
        })
      }
    }
  } catch (e) {
    console.error('Clerk fetch failed:', e.message)
  }

  const noReviews = reviewsList.length === 0
  const shouldShowReviewForm = Boolean(userId)

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-playfair text-3xl text-stone-800 mb-1">Latest reviews</h1>
        <p className="text-sm text-stone-400">Honest takes from real coffee drinkers</p>
      </div>
      <div className="flex justify-end mb-6">
        {shouldShowReviewForm && <ReviewForm />}
      </div>
      <div className="space-y-4">
        {noReviews && (
          <p className="text-sm text-stone-400 text-center py-16">No reviews yet - be the first!</p>
        )}
        {reviewsList.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            currentUserId={userId}
            showDelete={true}
            username={usersMap[review.clerk_user_id]}
            imageUrl={imageMap[review.clerk_user_id]}
          />
        ))}
      </div>
    </div>
  )
}