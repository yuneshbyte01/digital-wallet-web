import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faUser, faPhone } from '@fortawesome/free-solid-svg-icons'
import { updateProfileSchema, type UpdateProfileInput } from '../schemas/profile.schemas'
import { useUpdateProfile } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import type { UserProfile } from '../types/profile.types'

interface UpdateProfileFormProps {
  profile: UserProfile
}

export function UpdateProfileForm({ profile }: UpdateProfileFormProps) {
  const updateProfile = useUpdateProfile()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
  })

  useEffect(() => {
    reset({ fullName: profile.fullName, phone: profile.phone })
  }, [profile, reset])

  return (
    <form onSubmit={handleSubmit((data) => updateProfile.mutate(data))} className="p-6 space-y-4">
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
      <div className="flex items-center gap-3 pt-1">
        <div className="flex-1">
          <p className="text-sm text-slate-500">Email</p>
          <p className="text-sm font-medium text-slate-700 mt-0.5">{profile.email}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Role</p>
          <p className="text-sm font-medium text-slate-700 mt-0.5">{profile.role}</p>
        </div>
      </div>
      <Button type="submit" isLoading={updateProfile.isPending}>
        Save changes
      </Button>
    </form>
  )
}