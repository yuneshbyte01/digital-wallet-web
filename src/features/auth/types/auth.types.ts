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

export interface ApiResponse<T> {
  status: number
  message: string
  data: T
  timestamp: string
}