import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { changePinSchema, type ChangePinInput } from '../schemas/profile.schemas'
import { useChangePin } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

export function ChangePinForm() {
  const changePin = useChangePin()

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ChangePinInput>({
      resolver: zodResolver(changePinSchema),
    })

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Change PIN</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Update your transaction PIN
        </p>
      </div>
      <form
        onSubmit={handleSubmit((data) => {
          changePin.mutate(
            { currentPin: data.currentPin, newPin: data.newPin },
            { onSuccess: () => reset() }
          )
        })}
        className="p-6 space-y-4"
      >
        <Input
          label="Current PIN"
          type="password"
          placeholder="Enter current PIN"
          leftIcon={faLock}
          autoComplete="current-password"
          error={errors.currentPin?.message}
          {...register('currentPin')}
        />
        <Input
          label="New PIN"
          type="password"
          placeholder="4–6 digits"
          leftIcon={faLock}
          autoComplete="new-password"
          error={errors.newPin?.message}
          {...register('newPin')}
        />
        <Input
          label="Confirm new PIN"
          type="password"
          placeholder="Re-enter new PIN"
          leftIcon={faLock}
          autoComplete="new-password"
          error={errors.confirmPin?.message}
          {...register('confirmPin')}
        />
        <Button type="submit" isLoading={changePin.isPending}>
          Change PIN
        </Button>
      </form>
    </div>
  )
}