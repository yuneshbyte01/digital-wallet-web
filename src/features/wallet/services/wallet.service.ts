import apiClient from '@/shared/lib/axios'
import type {
  ApiResponse,
  DepositRequest,
  LedgerEntryResponse,
  PagedResponse,
  WalletResponse,
} from '../types/wallet.types'

export const walletService = {
  async getMyWallet(): Promise<WalletResponse> {
    const res = await apiClient.get<ApiResponse<WalletResponse>>('/wallets/me')
    return res.data.data
  },

  async deposit(data: DepositRequest): Promise<LedgerEntryResponse> {
    const res = await apiClient.post<ApiResponse<LedgerEntryResponse>>('/wallets/deposit', data)
    return res.data.data
  },

  async getLedgerEntries(
    page: number = 0,
    size: number = 20
  ): Promise<PagedResponse<LedgerEntryResponse>> {
    const res = await apiClient.get<ApiResponse<PagedResponse<LedgerEntryResponse>>>(
      '/wallets/me/ledger-entries',
      { params: { page, size, sort: 'createdAt,desc' } }
    )
    return res.data.data
  },
}