export interface UserProfile {
  id: string
  fullName: string
  email: string
  phone: string
  role: string
  status: 'ACTIVE' | 'LOCKED' | 'SUSPENDED'
  kycStatus: 'PENDING' | 'VERIFIED' | 'REJECTED'
  kycDocType?: string
  kycDocNumber?: string
  createdAt: string
}

export interface UpdateProfileRequest {
  fullName: string
  phone: string
}

export interface SetPinRequest {
  pin: string
}

export interface KycRequest {
  docType: string
  docNumber: string
}

export interface ApiResponse<T> {
  status: number
  message: string
  data: T
  timestamp: string
}