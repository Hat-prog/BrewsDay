'use client'
import { upsertProfile } from '@/lib/actions'

export default function ProfileForm({ profile }) {
  const defaultUsername = profile?.username ? profile.username : ''
  const defaultBiography = profile?.biography ? profile.biography : ''

  return (
    <form action={upsertProfile} className="space-y-4">
      <div>
        <label className="label">Username</label>
        <input
          name="username"
          defaultValue={defaultUsername}
          className="input"
          placeholder="Your name"
        />
      </div>
      <div>
        <label className="label">Biography</label>
        <textarea
          name="biography"
          defaultValue={defaultBiography}
          className="input"
          rows={3}
          placeholder="Tell us about your coffee obsession..."
        />
      </div>
      <button type="submit" className="btn-primary">
        Save profile
      </button>
    </form>
  )
}