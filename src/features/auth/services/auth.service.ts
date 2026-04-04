import apiClient from '@/shared/lib/axios'
import type {
  ApiResponse,
  AuthResponse,
  ForgotPasswordRequest,
  ForgotPinRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  ResetPinRequest,
} from '../types/auth.types'

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data)
    return res.data.data
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data)
    return res.data.data
  },

  async logout(refreshToken: string): Promise<void> {
    await apiClient.post('/auth/logout', { refreshToken })
  },

  async refresh(refreshToken: string): Promise<AuthResponse> {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/refresh', { refreshToken })
    return res.data.data
  },

  async forgotPassword(data: ForgotPasswordRequest): Promise<string> {
    const res = await apiClient.post<ApiResponse<string>>('/auth/forgot-password', data)
    return res.data.message
  },

  async resetPassword(data: ResetPasswordRequest): Promise<string> {
    const res = await apiClient.post<ApiResponse<string>>('/auth/reset-password', data)
    return res.data.message
  },

  async forgotPin(data: ForgotPinRequest): Promise<string> {
    const res = await apiClient.post<ApiResponse<string>>('/auth/forgot-pin', data)
    return res.data.message
  },

  async resetPin(data: ResetPinRequest): Promise<string> {
    const res = await apiClient.post<ApiResponse<string>>('/auth/reset-pin', data)
    return res.data.message
  },
}