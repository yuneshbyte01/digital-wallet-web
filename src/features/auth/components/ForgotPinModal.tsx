import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faPhone, faKey } from '@fortawesome/free-solid-svg-icons'
import {
  forgotPinSchema,
  resetPinSchema,
  type ForgotPinInput,
  type ResetPinInput,
} from '../schemas/auth.schemas'
import { useForgotPin, useResetPin } from '../hooks/useAuth'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

interface ForgotPinModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ForgotPinModal({ isOpen, onClose }: ForgotPinModalProps) {
  const [step, setStep] = useState<'request' | 'reset'>('request')
  const [submittedPhone, setSubmittedPhone] = useState('')

  const forgotPin = useForgotPin()
  const resetPin  = useResetPin()

  const requestForm = useForm<ForgotPinInput>({
    resolver: zodResolver(forgotPinSchema),
  })

  const resetForm = useForm<ResetPinInput>({
    resolver: zodResolver(resetPinSchema),
  })

  const handleClose = () => {
    setStep('request')
    requestForm.reset()
    resetForm.reset()
    onClose()
  }

  const handleRequest = (data: ForgotPinInput) => {
    forgotPin.mutate(data, {
      onSuccess: () => {
        setSubmittedPhone(data.phone)
        resetForm.setValue('phone', data.phone)
        setStep('reset')
      },
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={step === 'request' ? 'Forgot PIN' : 'Reset PIN'}
    >
      {step === 'request' ? (
        <form onSubmit={requestForm.handleSubmit(handleRequest)} className="space-y-4">
          <p className="text-sm text-slate-500">
            Enter your phone number and we will send an OTP to your registered email.
          </p>

          <Input
            label="Phone number"
            type="tel"
            placeholder="98XXXXXXXX"
            leftIcon={faPhone}
            error={requestForm.formState.errors.phone?.message}
            {...requestForm.register('phone')}
          />

          <Button
            type="submit"
            className="w-full"
            isLoading={forgotPin.isPending}
          >
            Send OTP
          </Button>
        </form>
      ) : (
        <form
          onSubmit={resetForm.handleSubmit((data) =>
            resetPin.mutate(data, { onSuccess: handleClose })
          )}
          className="space-y-4"
        >
          <input type="hidden" {...resetForm.register('phone')} />

          <div className="bg-brand-50 border border-brand-100 rounded-lg px-4 py-3">
            <p className="text-sm text-brand-700">
              OTP sent to registered email for{' '}
              <span className="font-medium">{submittedPhone}</span>
            </p>
          </div>

          <Input
            label="OTP"
            type="text"
            placeholder="6-digit OTP"
            leftIcon={faKey}
            maxLength={6}
            autoComplete="one-time-code"
            error={resetForm.formState.errors.otp?.message}
            {...resetForm.register('otp')}
          />

          <Input
            label="New PIN"
            type="password"
            placeholder="4-digit PIN"
            leftIcon={faKey}
            maxLength={4}
            autoComplete="new-password"
            error={resetForm.formState.errors.newPin?.message}
            {...resetForm.register('newPin')}
          />

          <Input
            label="Confirm new PIN"
            type="password"
            placeholder="Re-enter new PIN"
            leftIcon={faKey}
            maxLength={4}
            autoComplete="new-password"
            error={resetForm.formState.errors.confirmPin?.message}
            {...resetForm.register('confirmPin')}
          />

          <Button
            type="submit"
            className="w-full"
            isLoading={resetPin.isPending}
          >
            Reset PIN
          </Button>

          <button
            type="button"
            onClick={() => setStep('request')}
            className="w-full text-center text-sm text-brand-600 hover:underline"
          >
            Resend OTP
          </button>
        </form>
      )}
    </Modal>
  )
}