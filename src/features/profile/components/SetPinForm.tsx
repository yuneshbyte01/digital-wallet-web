import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { setPinSchema, type SetPinInput } from '../schemas/profile.schemas'
import { useSetPin } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

export function SetPinForm() {
  const setPin = useSetPin()

  const { register, handleSubmit, reset, formState: { errors } } = useForm<SetPinInput>({
    resolver: zodResolver(setPinSchema),
  })

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Transaction PIN</h3>
        <p className="text-sm text-slate-500 mt-0.5">Set or update your 4–6 digit transaction PIN</p>
      </div>
      <form
        onSubmit={handleSubmit((data) => {
          setPin.mutate(
            { pin: data.pin },
            { onSuccess: () => reset() }
          )
        })}
        className="p-6 space-y-4"
      >
        <Input
          label="New PIN"
          type="password"
          placeholder="4–6 digits"
          leftIcon={faLock}
          error={errors.pin?.message}
          {...register('pin')}
        />
        <Input
          label="Confirm PIN"
          type="password"
          placeholder="Re-enter PIN"
          leftIcon={faLock}
          error={errors.confirmPin?.message}
          {...register('confirmPin')}
        />
        <Button type="submit" isLoading={setPin.isPending}>
          Set PIN
        </Button>
      </form>
    </div>
  )
}