export interface TransferRequest {
  receiverPhone: string
  amount: number
  pin: string
  idempotencyKey: string
  note?: string
}

export interface TransferResponse {
  id: string
  amount: number
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REVERSED'
  note?: string
  idempotencyKey: string
  createdAt: string
  completedAt?: string
  senderWalletId: string
  receiverWalletId: string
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