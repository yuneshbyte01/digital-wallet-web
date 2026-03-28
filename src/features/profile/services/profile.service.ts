import apiClient from '@/shared/lib/axios'
import type {
  ApiResponse,
  KycRequest,
  SetPinRequest,
  UpdateProfileRequest,
  UserProfile,
} from '../types/profile.types'

export const profileService = {
  async getMyProfile(): Promise<UserProfile> {
    const res = await apiClient.get<ApiResponse<UserProfile>>('/users/me')
    return res.data.data
  },

  async updateProfile(data: UpdateProfileRequest): Promise<UserProfile> {
    const res = await apiClient.put<ApiResponse<UserProfile>>('/users/me', data)
    return res.data.data
  },

  async setPin(data: SetPinRequest): Promise<void> {
    await apiClient.post('/users/me/pin', data)
  },

  async submitKyc(data: KycRequest): Promise<void> {
    await apiClient.post('/users/me/kyc', data)
  },
}