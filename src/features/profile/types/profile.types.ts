export interface UserProfile {
  id: string
  fullName: string
  email: string
  phone: string
  role: string
  status: 'ACTIVE' | 'LOCKED' | 'SUSPENDED'
  kycStatus: 'NOT_SUBMITTED' | 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'
  createdAt: string
}

export interface KycDetails {
  dateOfBirth: string
  address: string
  fatherName: string
  motherName: string
  grandfatherName: string
  maritalStatus: 'SINGLE' | 'MARRIED'
  spouseName?: string
  spousePhone?: string
  documentType: string
  documentId: string
  documentIssueDate: string
  documentIssuedPlace: string
  kycStatus: 'NOT_SUBMITTED' | 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'
  rejectionReason?: string
}

export interface UpdateProfileRequest {
  fullName: string
  phone: string
}

export interface SetPinRequest {
  pin: string
}

export interface KycRequest {
  dateOfBirth: string
  address: string
  fatherName: string
  motherName: string
  grandfatherName: string
  maritalStatus: string
  spouseName?: string
  spousePhone?: string
  documentType: string
  documentId: string
  documentIssueDate: string
  documentIssuedPlace: string
}

export interface ApiResponse<T> {
  status: number
  message: string
  data: T
  timestamp: string
}