import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminService } from '../services/admin.service'
import { queryKeys } from '@/shared/lib/queryKeys'
import { useToast } from '@/shared/hooks/useToast'
import type { KycReviewRequest } from '../types/admin.types'

export function useAdminUsers(page: number = 0) {
  return useQuery({
    queryKey: queryKeys.admin.users(page),
    queryFn: () => adminService.getUsers(page),
  })
}

export function useLockUser() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: ({ userId, lock }: { userId: string; lock: boolean }) =>
      lock ? adminService.lockUser(userId) : adminService.unlockUser(userId),
    onSuccess: (_, { lock }) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
      toast.success(lock ? 'User locked' : 'User unlocked')
    },
    onError: () => toast.error('Action failed — please try again'),
  })
}

export function useUpdateKycStatus() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: ({ userId, status }: { userId: string; status: 'VERIFIED' | 'REJECTED' }) =>
      adminService.updateKycStatus(userId, status),
    onSuccess: (_, { status }) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
      toast.success(`KYC ${status.toLowerCase()}`)
    },
    onError: () => toast.error('Failed to update KYC status'),
  })
}

export function useAdminWallets(page: number = 0) {
  return useQuery({
    queryKey: ['admin', 'wallets', page],
    queryFn: () => adminService.getWallets(page),
  })
}

export function useFreezeWallet() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (walletId: string) => adminService.freezeWallet(walletId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'wallets'] })
      toast.success('Wallet status updated')
    },
    onError: () => toast.error('Failed to update wallet status'),
  })
}

export function useAdminTransfers(page: number = 0) {
  return useQuery({
    queryKey: ['admin', 'transfers', page],
    queryFn: () => adminService.getTransfers(page),
  })
}

export function useReverseTransfer() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (transferId: string) => adminService.reverseTransfer(transferId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'transfers'] })
      toast.success('Transfer reversed')
    },
    onError: () => toast.error('Failed to reverse transfer'),
  })
}

export function useAuditLogs(page: number = 0) {
  return useQuery({
    queryKey: queryKeys.admin.auditLogs(page),
    queryFn: () => adminService.getAuditLogs(page),
  })
}

export function useFlaggedAccounts() {
  return useQuery({
    queryKey: queryKeys.admin.flagged(),
    queryFn: () => adminService.getFlaggedAccounts(),
  })
}

export function usePendingKyc(page: number = 0) {
  return useQuery({
    queryKey: ['admin', 'kyc', 'pending', page],
    queryFn: () => adminService.getPendingKyc(page),
  })
}

export function useKycByUser(userId: string) {
  return useQuery({
    queryKey: ['admin', 'kyc', userId],
    queryFn: () => adminService.getKycByUser(userId),
    enabled: !!userId,
  })
}

export function useReviewKyc() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: KycReviewRequest }) =>
      adminService.reviewKyc(userId, data),
    onSuccess: (_, { data }) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'kyc'] })
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.users(0) })
      toast.success(
        data.status === 'APPROVED' ? 'KYC approved successfully' : 'KYC rejected successfully'
      )
    },
    onError: () => toast.error('Failed to review KYC'),
  })
}