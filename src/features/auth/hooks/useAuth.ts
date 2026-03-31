import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/auth.service'
import { useAuthStore } from '../store/auth.store'
import { useToast } from '@/shared/hooks/useToast'
import type { LoginInput, RegisterInput } from '../schemas/auth.schemas'

export function useLogin() {
  const { setTokens, setUser } = useAuthStore()
  const navigate = useNavigate()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: LoginInput) => {
      const isPhone = /^\d{10}$/.test(data.identifier)
      return authService.login({
        identifier: data.identifier,
        ...(isPhone ? { pin: data.pin } : { password: data.password }),
      })
    },
    onSuccess: (res) => {
      setTokens(res.accessToken, res.refreshToken)
      setUser({
        id: res.userId,
        email: res.email,
        fullName: res.email,
        role: res.role as 'USER' | 'ADMIN' | 'COMPLIANCE_OFFICER',
        kycStatus: 'PENDING',
        status: 'ACTIVE',
      })
      if (res.role === 'ADMIN') {
        navigate('/admin/users', { replace: true })
      } else if (res.role === 'COMPLIANCE_OFFICER') {
        navigate('/compliance/audit-logs', { replace: true })
      } else {
        navigate('/dashboard', { replace: true })
      }
    },
    onError: (err: Error & { status?: number }) => {
      if (err.status === 423) {
        toast.error(err.message || 'Account locked — try again later')
      } else if (err.status === 401) {
        toast.error(err.message || 'Invalid credentials')
      } else {
        toast.error(err.message || 'Login failed — please try again')
      }
    },
  })
}

export function useRegister() {
  const navigate = useNavigate()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: RegisterInput) => authService.register(data),
    onSuccess: () => {
      toast.success('Account created — please log in')
      navigate('/login', { replace: true })
    },
    onError: (err: Error & { status?: number }) => {
      if (err.status === 409) {
        toast.error('Email or phone already registered')
      } else {
        toast.error('Registration failed — please try again')
      }
    },
  })
}

export function useLogout() {
  const { refreshToken, logout } = useAuthStore()
  const navigate = useNavigate()
  const toast = useToast()

  return useMutation({
    mutationFn: () => authService.logout(refreshToken ?? ''),
    onSettled: () => {
      logout()
      navigate('/login', { replace: true })
    },
    onError: () => {
      toast.error('Logout failed — session cleared locally')
    },
  })
}