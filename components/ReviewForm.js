'use client'
import { createReview } from '@/lib/actions'
import * as Dialog from '@radix-ui/react-dialog'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function ReviewForm() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const reviewFormRef = useRef(null)
  const router = useRouter()

  const handleSubmit = async (formData) => {
    await createReview(formData)
    setIsDialogOpen(false)
    reviewFormRef.current?.reset()
    router.refresh()
  }

  const ratings = [1, 2, 3, 4, 5]

  return (
    <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <Dialog.Trigger asChild>
        <button className="btn-primary">+ Write a review</button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 z-40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-7 w-full max-w-md z-50 border border-stone-100">
          <Dialog.Title className="font-playfair text-2xl text-stone-800 mb-1">New review</Dialog.Title>
          <p className="text-sm text-stone-400 mb-5">Share your honest take</p>
          <Dialog.Description className="sr-only">Write a new coffee shop review</Dialog.Description>
          <form ref={reviewFormRef} action={handleSubmit} className="space-y-3">
            <input name="shop_name" placeholder="Coffee shop name" required className="input" />
            <input name="location" placeholder="Location (optional)" className="input" />
            <select name="rating" className="input" required>
              <option value="">Rating...</option>
              {ratings.map((ratingValue) => (
                <option key={ratingValue} value={ratingValue}>
                  {ratingValue} ☕
                </option>
              ))}
            </select>
            <textarea name="body" placeholder="Your honest review..." required className="input resize-none" rows={4} />
            <div className="flex gap-3 justify-end pt-2">
              <Dialog.Close asChild>
                <button type="button" className="btn-ghost">Cancel</button>
              </Dialog.Close>
              <button type="submit" className="btn-primary">Post review</button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}