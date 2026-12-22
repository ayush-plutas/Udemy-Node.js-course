import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getUserProfile, updateUserProfile } from '../services/apiServices'
import { useAuthStore } from '../store/authStore'

export default function Profile() {
  const user = useAuthStore((state) => state.user)
  const token = useAuthStore((state) => state.token)
  const setAuth = useAuthStore((state) => state.setAuth)

  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!token) return

    async function loadProfile() {
      try {
        const res = await getUserProfile()
        setName(res.data?.name || '')
        setEmail(res.data?.email || '')
      } catch (err) {
        setError(err.message || 'Failed to load profile.')
      } finally {
        setIsLoading(false)
      }
    }

    loadProfile()
  }, [token])

  if (!user || !token) {
    return <Navigate to="/login" replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name.trim()) return setError('Please enter your name.')
    if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email.')

    setIsSaving(true)
    try {
      const res = await updateUserProfile({ name: name.trim(), email: email.trim() })
      const updated = res.data
      if (updated) {
        setAuth(
          { _id: updated._id, name: updated.name, email: updated.email, role: updated.role },
          token
        )
      }
      setSuccess('Profile updated.')
      setInterval(() => {
        setSuccess('')
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to update profile.')
    } finally {
      setIsSaving(false)
    }
  }

  return (

    <main className="bg-slate-50 flex items-center justify-center h-[70%] px-4 py-8">

      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

        {/* Profile Header */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-slate-900">
            My Profile
          </h1>
          <span className="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-600 capitalize">
            {user.role}
          </span>
        </div>

        {/* Messages */}
        {error && (
          <p className="mb-4 p-3 rounded-lg bg-red-50 text-sm text-red-600">
            {error}
          </p>
        )}

        {success && (
          <p className="mb-4 p-3 rounded-lg bg-emerald-50 text-sm text-emerald-700">
            {success}
          </p>
        )}

        {/* Profile Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
            />
          </div>

          {/* Action */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isLoading || isSaving}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>

        </form>
      </div>

    </main>

  )
}
