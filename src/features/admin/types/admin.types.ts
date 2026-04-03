export interface AdminUser {
  id: string
  fullName: string
  email: string
  phone: string
  role: string
  status: 'ACTIVE' | 'LOCKED' | 'SUSPENDED'
  kycStatus: 'NOT_SUBMITTED' | 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'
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

export interface KycDetailResponse {
  id: string
  userId: string
  dateOfBirth: string
  address: string
  fatherName: string
  motherName: string
  grandfatherName: string
  maritalStatus: string
  spouseName: string | null
  spousePhone: string | null
  documentType: string
  documentId: string
  documentIssueDate: string
  documentIssuedPlace: string
  documentPicturePath: string | null
  kycStatus: string
  submittedAt: string
  reviewedAt: string | null
  rejectionReason: string | null
  createdAt: string
}

export interface KycReviewRequest {
  status: 'APPROVED' | 'REJECTED'
  rejectionReason?: string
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