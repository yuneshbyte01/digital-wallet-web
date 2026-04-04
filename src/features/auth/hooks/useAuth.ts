import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/auth.service'
import { useAuthStore } from '../store/auth.store'
import { useToast } from '@/shared/hooks/useToast'
import { profileService } from '@/features/profile/services/profile.service'
import type {
  ForgotPasswordInput,
  ForgotPinInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  ResetPinInput,
} from '../schemas/auth.schemas'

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
    onSuccess: async (res) => {
      setTokens(res.accessToken, res.refreshToken)

      try {
        const profile = await profileService.getMyProfile()
        setUser({
          id: profile.id,
          email: profile.email,
          fullName: profile.fullName,
          role: profile.role as 'USER' | 'ADMIN' | 'COMPLIANCE_OFFICER',
          kycStatus: profile.kycStatus,
          status: profile.status,
        })
      } catch {
        setUser({
          id: res.userId,
          email: res.email,
          fullName: res.email,
          role: res.role as 'USER' | 'ADMIN' | 'COMPLIANCE_OFFICER',
          kycStatus: 'PENDING',
          status: 'ACTIVE',
        })
      }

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
    onError: (err: Error & { status?: number; message?: string }) => {
      if (err.status === 409) {
        const message = err.message?.toLowerCase() ?? ''
        if (message.includes('email')) {
          toast.error('This email is already registered')
        } else if (message.includes('phone')) {
          toast.error('This phone number is already registered')
        } else {
          toast.error('Email or phone already registered')
        }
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

export function useForgotPassword() {
  const toast = useToast()

  return useMutation({
    mutationFn: (data: ForgotPasswordInput) => authService.forgotPassword(data),
    onSuccess: (message) => {
      toast.success(message || 'OTP sent to your email')
    },
    onError: () => toast.error('Failed to send OTP — check your email and try again'),
  })
}

export function useResetPassword() {
  const navigate = useNavigate()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: ResetPasswordInput) =>
      authService.resetPassword({
        email: data.email,
        otp: data.otp,
        newPassword: data.newPassword,
      }),
    onSuccess: () => {
      toast.success('Password reset successfully — please log in')
      navigate('/login', { replace: true })
    },
    onError: (err: Error & { status?: number }) => {
      if (err.status === 400) {
        toast.error('Invalid or expired OTP — request a new one')
      } else {
        toast.error('Password reset failed — please try again')
      }
    },
  })
}

export function useForgotPin() {
  const toast = useToast()

  return useMutation({
    mutationFn: (data: ForgotPinInput) => authService.forgotPin(data),
    onSuccess: (message) => {
      toast.success(message || 'OTP sent to your registered email')
    },
    onError: () => toast.error('Failed to send OTP — check your phone number and try again'),
  })
}

export function useResetPin() {
  const navigate = useNavigate()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: ResetPinInput) =>
      authService.resetPin({
        phone: data.phone,
        otp: data.otp,
        newPin: data.newPin,
      }),
    onSuccess: () => {
      toast.success('PIN reset successfully — please log in')
      navigate('/login', { replace: true })
    },
    onError: (err: Error & { status?: number }) => {
      if (err.status === 400) {
        toast.error('Invalid or expired OTP — request a new one')
      } else {
        toast.error('PIN reset failed — please try again')
      }
    },
  })
}