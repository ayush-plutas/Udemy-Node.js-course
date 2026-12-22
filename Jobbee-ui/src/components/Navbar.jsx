import { Link, useNavigate } from 'react-router-dom'
import { logoutUser } from '../services/apiServices'
import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  async function handleLogout() {
    try {
      await logoutUser()
    } catch (error) {
      console.log('logout error', error)
    }

    // Clear user & token from Zustand
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="w-full bg-white border-b border-slate-200">
      <nav className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">
        {/* Left side: App Title */}
        <Link
          to={user ? '/dashboard' : '/login'}
          className="text-xl font-bold text-slate-900 tracking-tight"
        >
          Jobbee
        </Link>

        {/* Middle links (shown for user role only) */}
        {user?.role === 'user' && (
          <div className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Jobs
            </Link>
            <Link
              to="/applied-jobs"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Applied Jobs
            </Link>
          </div>
        )}


        {/* Middle links (shown for employer role only) */}
        {user?.role === 'employer' && (
          <div className="flex items-center gap-6">
            <Link
              to="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Posted Jobs
            </Link>
            <Link
              to="/post-job"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Post job
            </Link>
          </div>
        )}



        {/* Right side: Show user info when logged in, Login/Register when logged out */}
        {user ? (
          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              title="View Profile"
              className="text-right border border-slate-300 rounded-lg px-4 py-1 hover:bg-slate-100 transition-colors"
            >
              <p className="text-sm font-medium text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user.role}</p>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
