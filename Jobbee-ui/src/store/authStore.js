import { create } from 'zustand'
import {persist} from 'zustand/middleware'

export const useAuthStore = create(
  persist((set) => ({
    // 1. Data (State)
    user: null,
    token: null,

    // 2. Functions to update the data (Actions)
    setAuth: (user, token) => set({ user, token }),

    logout: () => set({ user: null, token: null }),
  }),
  {
     name : "Jobbee-auth"
  })
)


