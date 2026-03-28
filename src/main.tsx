import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { queryClient } from '@/app/queryClient'
import { router } from '@/app/router'
import { useAuthStore } from '@/features/auth/store/auth.store'
import './index.css'

const root = createRoot(document.getElementById('root')!)

// Wait for Zustand persist to rehydrate before rendering
useAuthStore.persist.onFinishHydration(() => {
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster
          position="top-right"
          toastOptions={{ duration: 4000, style: { fontSize: '14px' } }}
        />
      </QueryClientProvider>
    </StrictMode>
  )
})

// Also render immediately in case hydration already finished
if (useAuthStore.persist.hasHydrated()) {
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster
          position="top-right"
          toastOptions={{ duration: 4000, style: { fontSize: '14px' } }}
        />
      </QueryClientProvider>
    </StrictMode>
  )
}