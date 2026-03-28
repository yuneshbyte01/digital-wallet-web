import apiClient from '@/shared/lib/axios'
import type {
  ApiResponse,
  PagedResponse,
  TransferRequest,
  TransferResponse,
} from '../types/transfer.types'

export const transferService = {
  async createTransfer(data: TransferRequest): Promise<TransferResponse> {
    const res = await apiClient.post<ApiResponse<TransferResponse>>('/transfers', data)
    return res.data.data
  },

  async getTransfers(page: number = 0, size: number = 20): Promise<PagedResponse<TransferResponse>> {
    const res = await apiClient.get<ApiResponse<PagedResponse<TransferResponse>>>('/transfers', {
      params: { page, size, sort: 'createdAt,desc' },
    })
    return res.data.data
  },

  async getTransferById(id: string): Promise<TransferResponse> {
    const res = await apiClient.get<ApiResponse<TransferResponse>>(`/transfers/${id}`)
    return res.data.data
  },
}