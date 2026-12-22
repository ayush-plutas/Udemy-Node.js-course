import { useAuthStore } from '../store/authStore'

// Base URL loaded from .env 
const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1'


export async function apiRequest(endpoint, options = {}) {
  // Read token directly from Zustand store (single source of truth)
  const token = useAuthStore.getState().token

  const isFormData = options.body instanceof FormData

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...options.headers,
  }

  
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include', 
  })

  // Safely parse JSON (in case the server returns an empty or non-JSON response)
  let data
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    // Backend returns { message } in fallback/prod and { errMessage } in dev mode
    const message =
      data?.message || data?.errMessage || `Request failed (${response.status})`

    throw new Error(message)
  }

  return data
}
