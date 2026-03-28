export interface AdminUser {
  id: string
  fullName: string
  email: string
  phone: string
  role: string
  status: 'ACTIVE' | 'LOCKED' | 'SUSPENDED'
  kycStatus: 'PENDING' | 'VERIFIED' | 'REJECTED'
  createdAt: string
}

export interface AdminWallet {
  id: string
  userId: string
  currency: string
  status: 'ACTIVE' | 'FROZEN'
  createdAt: string
}

export interface AdminTransfer {
  id: string
  senderWalletId: string
  receiverWalletId: string
  amount: number
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REVERSED'
  note?: string
  createdAt: string
  completedAt?: string
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  ipAddress: string
  userAgent: string
  createdAt: string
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