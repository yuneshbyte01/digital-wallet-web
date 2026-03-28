import apiClient from '@/shared/lib/axios'
import type { ApiResponse, StatementResponse } from '../types/statement.types'

export const statementService = {
  async getMyStatements(): Promise<StatementResponse[]> {
    const res = await apiClient.get<ApiResponse<StatementResponse[]>>('/statements/me')
    return res.data.data
  },

  async downloadStatement(year: number, month: number): Promise<Blob> {
    const res = await apiClient.get(`/statements/${year}/${month}`, {
      responseType: 'blob',
    })
    return res.data
  },
}