import apiClient from '@/shared/lib/axios'
import type {
  ApiResponse,
  ChangePasswordRequest,
  ChangePinRequest,
  KycDetails,
  KycRequest,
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

  async changePassword(data: ChangePasswordRequest): Promise<void> {
    await apiClient.put('/users/me/password', data)
  },

  async changePin(data: ChangePinRequest): Promise<void> {
    await apiClient.put('/users/me/pin', data)
  },

  async getKyc(): Promise<KycDetails> {
    const res = await apiClient.get<ApiResponse<KycDetails>>('/users/me/kyc')
    return res.data.data
  },

  async submitKyc(data: KycRequest): Promise<void> {
    await apiClient.post('/users/me/kyc', data)
  },

  async uploadProfilePhoto(file: File): Promise<string> {
    const formData = new FormData()
    formData.append('file', file)
    const res = await apiClient.post<ApiResponse<string>>(
      '/users/me/profile-photo',
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return res.data.data
  },

  async uploadDocumentPhoto(file: File): Promise<string> {
    const formData = new FormData()
    formData.append('file', file)
    const res = await apiClient.post<ApiResponse<string>>(
      '/users/me/kyc/document-photo',
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return res.data.data
  },
}