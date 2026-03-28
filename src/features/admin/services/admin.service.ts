import apiClient from '@/shared/lib/axios'
import type {
  AdminTransfer,
  AdminUser,
  AdminWallet,
  ApiResponse,
  AuditLog,
  PagedResponse,
} from '../types/admin.types'

export const adminService = {
  // ── Users ──────────────────────────────────────────────────────────────
  async getUsers(page: number = 0, size: number = 20): Promise<PagedResponse<AdminUser>> {
    const res = await apiClient.get<ApiResponse<PagedResponse<AdminUser>>>('/admin/users', {
      params: { page, size },
    })
    return res.data.data
  },

  async lockUser(userId: string): Promise<void> {
    await apiClient.put(`/admin/users/${userId}/lock`)
  },

  async unlockUser(userId: string): Promise<void> {
    await apiClient.put(`/admin/users/${userId}/lock`)
  },

  async updateKycStatus(
  userId: string,
  status: 'VERIFIED' | 'REJECTED'
): Promise<void> {
  await apiClient.put(`/admin/users/${userId}/kyc-status`, null, {
    params: { status },
  })
},

  // ── Wallets ────────────────────────────────────────────────────────────
  async getWallets(page: number = 0, size: number = 20): Promise<PagedResponse<AdminWallet>> {
    const res = await apiClient.get<ApiResponse<PagedResponse<AdminWallet>>>('/admin/wallets', {
      params: { page, size },
    })
    return res.data.data
  },

  async freezeWallet(walletId: string): Promise<void> {
    await apiClient.put(`/admin/wallets/${walletId}/freeze`)
  },

  // ── Transfers ──────────────────────────────────────────────────────────
  async getTransfers(page: number = 0, size: number = 20): Promise<PagedResponse<AdminTransfer>> {
    const res = await apiClient.get<ApiResponse<PagedResponse<AdminTransfer>>>(
      '/admin/transfers',
      { params: { page, size } }
    )
    return res.data.data
  },

  async reverseTransfer(transferId: string): Promise<void> {
    await apiClient.put(`/admin/transfers/${transferId}/reversal`)
  },

  // ── Compliance ─────────────────────────────────────────────────────────
  async getAuditLogs(page: number = 0, size: number = 20): Promise<PagedResponse<AuditLog>> {
    const res = await apiClient.get<ApiResponse<PagedResponse<AuditLog>>>(
      '/compliance/audit-logs',
      { params: { page, size } }
    )
    return res.data.data
  },

  async getFlaggedAccounts(): Promise<AdminUser[]> {
    const res = await apiClient.get<ApiResponse<AdminUser[]>>('/compliance/flagged-accounts')
    return res.data.data
  },
}