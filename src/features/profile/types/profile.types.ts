export interface UserProfile {
  id: string
  fullName: string
  email: string
  phone: string
  gender: string
  role: string
  status: 'ACTIVE' | 'LOCKED' | 'SUSPENDED'
  kycStatus: 'NOT_SUBMITTED' | 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'
  profilePictureUrl: string | null
  lastLoginAt: string
  createdAt: string
}

export interface KycDetails {
  id: string
  userId: string
  dateOfBirth: string
  address: string
  fatherName: string
  motherName: string
  grandfatherName: string
  maritalStatus: 'SINGLE' | 'MARRIED'
  spouseName?: string | null
  spousePhone?: string | null
  documentType: string
  documentId: string
  documentIssueDate: string
  documentIssuedPlace: string
  documentPicturePath: string | null
  kycStatus: 'NOT_SUBMITTED' | 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'
  rejectionReason?: string | null
  submittedAt?: string | null
  reviewedAt?: string | null
  createdAt?: string
}

export interface UpdateProfileRequest {
  fullName: string
  phone: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface ChangePinRequest {
  currentPin: string
  newPin: string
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