export interface WalletResponse {
  id: string
  balance: number
  currency: string
  status: 'ACTIVE' | 'FROZEN'
}

export interface LedgerEntryResponse {
  id: string
  amount: number
  entryType: 'DEPOSIT' | 'TRANSFER' | 'REVERSAL' | 'FEE' | 'WITHDRAWAL'
  description: string
  reference_id: string
  createdAt: string
}

export interface DepositRequest {
  amount: number
  idempotencyKey: string
}

export interface PagedResponse<T> {
  content: T[]
  totalPages: number
  totalElements: number
  number: number
  size: number
}

export interface ApiResponse<T> {
  status: number
  message: string
  data: T
  timestamp: string
}