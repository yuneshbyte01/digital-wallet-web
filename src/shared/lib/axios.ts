import axios from 'axios'
import { useAuthStore } from '@/features/auth/store/auth.store'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ── Request interceptor — attach access token ─────────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor — silent token refresh on 401/403 ───────────────
let isRefreshing = false
let failedQueue: Array<{
  resolve: (token: string) => void
  reject: (error: unknown) => void
}> = []

function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach((p) => {
    if (error) p.reject(error)
    else p.resolve(token!)
  })
  failedQueue = []
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error.response?.status

    // Only attempt refresh on 401 or 403, and only once per request
    if ((status !== 401 && status !== 403) || originalRequest._retry) {
      return Promise.reject(normaliseError(error))
    }

    // Queue requests while a refresh is already in flight
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return apiClient(originalRequest)
        })
        .catch((err) => Promise.reject(err))
    }

    originalRequest._retry = true
    isRefreshing = true

    const { refreshToken, setTokens, logout } = useAuthStore.getState()

    // No refresh token — log out immediately
    if (!refreshToken) {
      logout()
      window.location.href = '/login'
      return Promise.reject(normaliseError(error))
    }

    try {
      // Use plain axios to avoid interceptor loop
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
        { refreshToken }
      )

      const newAccessToken = data.data.accessToken
      const newRefreshToken = data.data.refreshToken

      // Update store with new tokens
      setTokens(newAccessToken, newRefreshToken)

      // Unblock queued requests
      processQueue(null, newAccessToken)

      // Replay original request with new token
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
      return apiClient(originalRequest)
    } catch {
      // Refresh failed — session is dead, log out
      processQueue(null, null)
      logout()
      window.location.href = '/login'
      return Promise.reject(new Error('Session expired — please log in again'))
    } finally {
      isRefreshing = false
    }
  }
)

// ── Error normalisation ───────────────────────────────────────────────────
function normaliseError(error: unknown): Error {
  if (axios.isAxiosError(error) && error.response?.data) {
    const data = error.response.data
    const err = new Error(data.message || 'Something went wrong') as Error & {
      status: number
      errors?: { field: string; message: string }[]
    }
    err.status = error.response.status
    if (data.errors) err.errors = data.errors
    return err
  }
  return new Error('Network error — please check your connection')
}

export default apiClient