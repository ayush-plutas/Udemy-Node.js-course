import { useState, useEffect } from 'react'
import { getAllUsers, deleteUser } from '../services/apiServices'
export default function AdminDashboard() {

    const [users, setUsers] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')


    useEffect(() => {
        async function loadAllUsers() {

            try {
                const response = await getAllUsers();
                setUsers(response?.data || [])

            } catch (err) {
                setError(err.message || 'Users fetching failed ')
            } finally {
                setIsLoading(false)
            }
        }

        loadAllUsers()
    }, [])


    // delete user profile

    async function handleDeleteUser(userId){
        try {
            await deleteUser(userId);
            setUsers((prevUsers) => prevUsers.filter((user) => user._id !== userId))
            
        } catch (err) {
            setError(err.message || 'Filed to delete user')
            
        }
    }



    return (
        <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold text-slate-900 mb-6">
          Users
        </h1>

        {isLoading && <p className="text-sm text-slate-500">Loading users...</p>}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!isLoading && !error && users.length === 0 && (
          <p className="text-sm text-slate-500">No users found.</p>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Name & Role Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      {user.name}
                    </h2>
                    <p className="text-sm text-slate-600">{user.email}</p>
                  </div>

                  <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 capitalize">
                    {user.role}
                  </span>
                </div>

                {/* Joined Date */}
                <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  Joined:{' '}
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'N/A'}
                </p>
              </div>

              {/* Delete User Button */}
              <button
                type="button"
                onClick={() => handleDeleteUser(user._id)}
                className="mt-4 w-full cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
              >
                Delete User
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
    )
}