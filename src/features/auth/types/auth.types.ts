export interface RegisterRequest {
  fullName: string
  email: string
  password: string
  phone: string
  pin: string
  gender: 'MALE' | 'FEMALE' | 'OTHER'
}

export interface LoginRequest {
  identifier: string
  password?: string
  pin?: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  userId: string
  email: string
  role: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  email: string
  otp: string
  newPassword: string
}

export interface ForgotPinRequest {
  phone: string
}

export interface ResetPinRequest {
  phone: string
  otp: string
  newPin: string
}

export interface ApiResponse<T> {
  status: number
  message: string
  data: T
  timestamp: string
}