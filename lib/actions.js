'use server'
import { supabase } from './supabase'
import { auth } from '@clerk/nextjs/server'
import { revalidatePath } from 'next/cache'

export async function upsertProfile(formData) {
  const { userId } = await auth()
  const username = formData.get('username')
  const biography = formData.get('biography')

  const { data, error } = await supabase.from('users').upsert(
    { clerk_user_id: userId, username, biography },
    { onConflict: 'clerk_user_id' }
  )
  console.log('Upsert profile response:', { data, error })
  revalidatePath('/profile')
}

export async function createReview(formData) {
  const { userId } = await auth()
  const shopName = formData.get('shop_name')
  const ratingValue = Number.parseInt(formData.get('rating'), 10)
  const body = formData.get('body')
  const location = formData.get('location')

  const { data, error } = await supabase.from('reviews').insert({
    clerk_user_id: userId,
    shop_name: shopName,
    rating: ratingValue,
    body,
    location,
  }).select()

  if (error) {
    console.error('Supabase error:', error)
    throw new Error('Failed to create review: ' + error.message)
  }

  console.log('Review created:', data)
  revalidatePath('/')
  revalidatePath('/profile')
}

export async function deleteReview(id) {
  const { userId } = await auth()

  const { data, error } = await supabase
    .from('reviews')
    .delete()
    .eq('id', id)
    .eq('clerk_user_id', userId)

  console.log('Delete response:', { data, error })
  revalidatePath('/')
  revalidatePath('/profile')
}