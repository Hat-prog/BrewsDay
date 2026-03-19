import { currentUser } from '@clerk/nextjs/server'
import { supabase } from '@/lib/supabase'
import ProfileForm from '@/components/ProfileForm'
import ReviewCard from '@/components/ReviewCard'
import { redirect } from 'next/navigation'

export default async function ProfilePage() {
  const user = await currentUser()

  if (!user) redirect('/')

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('clerk_user_id', user.id)
    .single()

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('clerk_user_id', user.id)
    .order('created_at', { ascending: false })

  const reviewsList = reviews ? reviews : []
  const noReviews = reviewsList.length === 0
  const userEmail = user.emailAddresses?.[0]?.emailAddress

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-playfair text-3xl text-stone-800 mb-1">My Profile</h1>
        <p className="text-sm text-stone-400">{userEmail}</p>
      </div>

      <div className="bg-white border border-stone-100 rounded-2xl p-6 mb-8">
        <h2 className="font-playfair text-xl text-stone-700 mb-4">Edit profile</h2>
        <ProfileForm profile={profile} />
      </div>

      <h2 className="font-playfair text-xl text-stone-700 mb-4">My reviews</h2>
      <div className="space-y-4">
        {noReviews && (
          <p className="text-sm text-stone-400 text-center py-12">No reviews yet</p>
        )}
        {reviewsList.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            currentUserId={user.id}
            showDelete
            username={profile?.username}
            imageUrl={user.imageUrl}
          />
        ))}
      </div>
    </div>
  )
}