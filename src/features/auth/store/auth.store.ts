import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Role } from '@/shared/constants/app.constants'

interface User {
  id: string
  email: string
  fullName: string
  role: Role
  kycStatus: 'PENDING' | 'VERIFIED' | 'REJECTED' | 'NOT_SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED'
  status: 'ACTIVE' | 'LOCKED' | 'SUSPENDED'
}

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  user: User | null
  isAuthenticated: boolean

  setTokens: (accessToken: string, refreshToken: string) => void
  setUser: (user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,

      setTokens: (accessToken, refreshToken) =>
        set({ accessToken, refreshToken, isAuthenticated: true }),

      setUser: (user) => set({ user }),

      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
        })
        useAuthStore.persist.clearStorage()
      },
    }),
    { name: 'hamro-paisa-auth' }
  )
)

export type { User, Role }