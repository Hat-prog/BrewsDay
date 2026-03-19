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

  const usersMap = {}
  users?.forEach(u => { usersMap[u.clerk_user_id] = u.username })

  const imageMap = {}
  try {
    const clerkUserIds = [...new Set(reviews?.map(r => r.clerk_user_id) || [])]
    if (clerkUserIds.length > 0) {
      const client = await clerkClient()
      const { data: clerkUsers } = await client.users.getUserList({ userId: clerkUserIds })
      clerkUsers?.forEach(u => {
        imageMap[u.id] = u.imageUrl
      })
    }
  } catch (e) {
    console.error('Clerk fetch failed:', e.message)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-playfair text-3xl text-stone-800 mb-1">Latest reviews</h1>
        <p className="text-sm text-stone-400">Honest takes from real coffee drinkers</p>
      </div>
      <div className="flex justify-end mb-6">
        {userId && <ReviewForm />}
      </div>
      <div className="space-y-4">
        {(!reviews || reviews.length === 0) && (
          <p className="text-sm text-stone-400 text-center py-16">No reviews yet - be the first!</p>
        )}
        {reviews?.map(review => (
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