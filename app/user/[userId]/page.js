import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import ReviewCard from '@/components/ReviewCard'

export default async function UserPage({ params }) {
  const { userId } = params

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('clerk_user_id', userId)
    .single()

  if (!profile) notFound()

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('clerk_user_id', userId)
    .order('created_at', { ascending: false })

  const reviewsList = reviews ? reviews : []

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{profile.username || 'Anonymous'}</h1>
      <p className="text-gray-500 mb-6">{profile.biography}</p>
      <div className="space-y-4">
        {reviewsList.map((review) => (
          <ReviewCard key={review.id} review={review} username={profile.username} />
        ))}
      </div>
    </div>
  )
}