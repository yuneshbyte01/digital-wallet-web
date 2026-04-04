import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { changePasswordSchema, type ChangePasswordInput } from '../schemas/profile.schemas'
import { useChangePassword } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

export function ChangePasswordForm() {
  const changePassword = useChangePassword()

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ChangePasswordInput>({
      resolver: zodResolver(changePasswordSchema),
    })

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Change password</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Update your login password
        </p>
      </div>
      <form
        onSubmit={handleSubmit((data) => {
          changePassword.mutate(
            { currentPassword: data.currentPassword, newPassword: data.newPassword },
            { onSuccess: () => reset() }
          )
        })}
        className="p-6 space-y-4"
      >
        <Input
          label="Current password"
          type="password"
          placeholder="Enter current password"
          leftIcon={faLock}
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register('currentPassword')}
        />
        <Input
          label="New password"
          type="password"
          placeholder="Min 8 chars, 1 uppercase, 1 number"
          leftIcon={faLock}
          autoComplete="new-password"
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />
        <Input
          label="Confirm new password"
          type="password"
          placeholder="Re-enter new password"
          leftIcon={faLock}
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <Button type="submit" isLoading={changePassword.isPending}>
          Change password
        </Button>
      </form>
    </div>
  )
}