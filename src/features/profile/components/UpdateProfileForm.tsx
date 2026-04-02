import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faUser, faPhone, faCamera } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { updateProfileSchema, type UpdateProfileInput } from '../schemas/profile.schemas'
import { useUpdateProfile, useUploadProfilePhoto } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { Spinner } from '@/shared/components/ui/Spinner'
import type { UserProfile } from '../types/profile.types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')

function resolvePhotoUrl(path: string | null): string | null {
  if (!path) return null
  return path.startsWith('http') ? path : `${BASE_URL}/${path}`
}

interface UpdateProfileFormProps {
  profile: UserProfile
}

export function UpdateProfileForm({ profile }: UpdateProfileFormProps) {
  const updateProfile = useUpdateProfile()
  const uploadPhoto   = useUploadProfilePhoto()
  const photoInputRef = useRef<HTMLInputElement>(null)

  const photoUrl = resolvePhotoUrl(profile.profilePictureUrl)

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<UpdateProfileInput>({
      resolver: zodResolver(updateProfileSchema),
    })

  useEffect(() => {
    reset({ fullName: profile.fullName, phone: profile.phone })
  }, [profile, reset])

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    uploadPhoto.mutate(file)
  }

  const initials = profile.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <form
      onSubmit={handleSubmit((data) => updateProfile.mutate(data))}
      className="p-6 space-y-4"
    >
      {/* Avatar */}
      <div className="flex items-center gap-4 pb-2">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center overflow-hidden border-2 border-brand-200">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-brand-700 font-semibold text-lg">{initials}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => photoInputRef.current?.click()}
            className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center hover:bg-brand-700 transition-colors"
          >
            {uploadPhoto.isPending ? (
              <Spinner size="sm" className="border-white/30 border-t-white" />
            ) : (
              <FontAwesomeIcon icon={faCamera} className="w-3 h-3 text-white" />
            )}
          </button>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-700">{profile.fullName}</p>
          <p className="text-xs text-slate-400">{profile.email}</p>
          <p className="text-xs text-slate-400 mt-0.5">Click the camera to update photo</p>
        </div>
      </div>

      <Input
        label="Full name"
        leftIcon={faUser}
        error={errors.fullName?.message}
        {...register('fullName')}
      />
      <Input
        label="Phone"
        leftIcon={faPhone}
        error={errors.phone?.message}
        {...register('phone')}
      />

      <div className="flex items-center gap-3 pt-1 text-sm text-slate-500">
        <span>
          Email:{' '}
          <span className="text-slate-700 font-medium">{profile.email}</span>
        </span>
        <span>·</span>
        <span>
          Role:{' '}
          <span className="text-slate-700 font-medium">{profile.role}</span>
        </span>
      </div>

      <Button type="submit" isLoading={updateProfile.isPending}>
        Save changes
      </Button>
    </form>
  )
}