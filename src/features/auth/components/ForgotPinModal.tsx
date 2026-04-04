import { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faPhone, faKey, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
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
  const [step, setStep]                       = useState<'request' | 'sent' | 'reset'>('request')
  const [submittedPhone, setSubmittedPhone]   = useState('')
  const otpInputRef                           = useRef<HTMLInputElement>(null)

  const forgotPin = useForgotPin()
  const resetPin  = useResetPin()

  const requestForm = useForm<ForgotPinInput>({
    resolver: zodResolver(forgotPinSchema),
  })

  const resetForm = useForm<ResetPinInput>({
    resolver: zodResolver(resetPinSchema),
  })

  const {
    ref: otpInputRegisterRef,
    ...otpInputRegisterProps
  } = resetForm.register('otp')

  useEffect(() => {
    if (step === 'reset') {
      setTimeout(() => otpInputRef.current?.focus(), 100)
    }
  }, [step])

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
        setStep('sent')
      },
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        step === 'request' ? 'Forgot PIN' :
        step === 'sent'    ? 'Check your email' :
                             'Reset PIN'
      }
    >
      {/* Step 1 — Request OTP */}
      {step === 'request' && (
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
          <Button type="submit" className="w-full" isLoading={forgotPin.isPending}>
            Send OTP
          </Button>
        </form>
      )}

      {/* Step 2 — OTP sent confirmation */}
      {step === 'sent' && (
        <div className="text-center space-y-4 py-2">
          <div className="w-14 h-14 bg-brand-50 rounded-full flex items-center justify-center mx-auto">
            <FontAwesomeIcon icon={faEnvelope} className="w-6 h-6 text-brand-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700">OTP sent successfully</p>
            <p className="text-xs text-slate-400 mt-1">
              We sent a 6-digit code to your registered email for{' '}
              <span className="font-medium text-slate-600">{submittedPhone}</span>
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Valid for 5 minutes</p>
          </div>
          <Button className="w-full" onClick={() => setStep('reset')}>
            Enter OTP
          </Button>
          <button
            type="button"
            onClick={() => setStep('request')}
            className="w-full text-center text-sm text-brand-600 hover:underline"
          >
            Resend OTP
          </button>
        </div>
      )}

      {/* Step 3 — Reset PIN */}
      {step === 'reset' && (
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
            ref={(node) => {
              otpInputRef.current = node
              otpInputRegisterRef(node)
            }}
            error={resetForm.formState.errors.otp?.message}
            {...otpInputRegisterProps}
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
          <Button type="submit" className="w-full" isLoading={resetPin.isPending}>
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