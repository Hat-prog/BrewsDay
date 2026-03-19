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
        <button className="bg-amber-600 text-white px-4 py-2 rounded">
          + Write a review
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-6 w-full max-w-md z-50">
          <Dialog.Title className="text-xl font-bold mb-4">New review</Dialog.Title>
          <Dialog.Description className="sr-only">Write a new coffee shop review</Dialog.Description>
          <form ref={formRef} action={handleSubmit} className="space-y-4">
            <input name="shop_name" placeholder="Coffee shop name" required className="w-full border rounded px-3 py-2" />
            <input name="location" placeholder="Location (optional)" className="w-full border rounded px-3 py-2" />
            <select name="rating" className="w-full border rounded px-3 py-2" required>
              <option value="">Rating...</option>
              {[1,2,3,4,5].map(n => (
                <option key={n} value={n}>{n} ☕</option>
              ))}
            </select>
            <textarea name="body" placeholder="Your review..." required className="w-full border rounded px-3 py-2" rows={4} />
            <div className="flex gap-3 justify-end">
              <Dialog.Close asChild>
                <button type="button" className="px-4 py-2 border rounded">Cancel</button>
              </Dialog.Close>
              <button type="submit" className="bg-amber-600 text-white px-4 py-2 rounded">Post</button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}