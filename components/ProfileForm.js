'use client'
import { createReview } from '@/lib/actions'
import * as Dialog from '@radix-ui/react-dialog'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function ReviewForm() {
  const [open, setOpen] = useState(false)
  const formRef = useRef(null)
  const router = useRouter()

  const handleSubmit = async (formData) => {
    await createReview(formData)
    setOpen(false)
    formRef.current?.reset()
    router.refresh()
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="bg-stone-800 text-white text-sm px-5 py-2 rounded-full hover:bg-stone-700 transition-colors">
          + Write a review
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 z-40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-7 w-full max-w-md z-50 border border-stone-100">
          <Dialog.Title className="font-playfair text-2xl text-stone-800 mb-1">New review</Dialog.Title>
          <p className="text-sm text-stone-400 mb-5">Share your honest take</p>
          <Dialog.Description className="sr-only">Write a new coffee shop review</Dialog.Description>
          <form ref={formRef} action={handleSubmit} className="space-y-3">
            <input name="shop_name" placeholder="Coffee shop name" required className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-400" />
            <input name="location" placeholder="Location (optional)" className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-400" />
            <select name="rating" className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-400" required>
              <option value="">Rating...</option>
              {[1,2,3,4,5].map(n => (
                <option key={n} value={n}>{n} ☕</option>
              ))}
            </select>
            <textarea name="body" placeholder="Your honest review..." required className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-400 resize-none" rows={4} />
            <div className="flex gap-3 justify-end pt-2">
              <Dialog.Close asChild>
                <button type="button" className="text-sm text-stone-400 px-4 py-2 hover:text-stone-600 transition-colors">Cancel</button>
              </Dialog.Close>
              <button type="submit" className="text-sm bg-stone-800 text-white px-5 py-2 rounded-full hover:bg-stone-700 transition-colors">Post review</button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}