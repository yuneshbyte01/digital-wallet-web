import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { profileService } from '../services/profile.service'
import { useToast } from '@/shared/hooks/useToast'
import { useAuthStore } from '@/features/auth/store/auth.store'
import type {
  ChangePasswordRequest,
  ChangePinRequest,
  KycRequest,
  UpdateProfileRequest,
} from '../types/profile.types'

export function useProfile() {
  return useQuery({
    queryKey: queryKeys.user.me(),
    queryFn: () => profileService.getMyProfile(),
  })
}

export function useKyc() {
  return useQuery({
    queryKey: ['kyc', 'me'],
    queryFn: () => profileService.getKyc(),
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  const { setUser } = useAuthStore()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => profileService.updateProfile(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me() })
      setUser({
        id: res.id,
        email: res.email,
        fullName: res.fullName,
        role: res.role as never,
        kycStatus: res.kycStatus,
        status: res.status,
      })
      toast.success('Profile updated successfully')
    },
    onError: () => toast.error('Failed to update profile'),
  })
}

export function useChangePassword() {
  const toast = useToast()

  return useMutation({
    mutationFn: (data: ChangePasswordRequest) => profileService.changePassword(data),
    onSuccess: () => toast.success('Password changed successfully'),
    onError: (err: Error & { status?: number }) => {
      if (err.status === 400) {
        toast.error('Current password is incorrect')
      } else {
        toast.error('Failed to change password')
      }
    },
  })
}

export function useChangePin() {
  const toast = useToast()

  return useMutation({
    mutationFn: (data: ChangePinRequest) => profileService.changePin(data),
    onSuccess: () => toast.success('PIN changed successfully'),
    onError: (err: Error & { status?: number }) => {
      if (err.status === 400) {
        toast.error('Current PIN is incorrect')
      } else {
        toast.error('Failed to change PIN')
      }
    },
  })
}

export function useSubmitKyc() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: KycRequest) => profileService.submitKyc(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me() })
      queryClient.invalidateQueries({ queryKey: ['kyc', 'me'] })
      toast.success('KYC submitted — pending verification')
    },
    onError: () => toast.error('Failed to submit KYC'),
  })
}

export function useUploadProfilePhoto() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (file: File) => profileService.uploadProfilePhoto(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.user.me() })
      toast.success('Profile photo uploaded')
    },
    onError: () => toast.error('Failed to upload photo — max 5MB, JPEG or PNG only'),
  })
}

export function useUploadDocumentPhoto() {
  const toast = useToast()

  return useMutation({
    mutationFn: (file: File) => profileService.uploadDocumentPhoto(file),
    onSuccess: () => toast.success('Document photo uploaded'),
    onError: () => toast.error('Failed to upload document — max 5MB, JPEG/PNG/PDF only'),
  })
}