import { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faEnvelope, faKey, faLock } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  type ForgotPasswordInput,
  type ResetPasswordInput,
} from '../schemas/auth.schemas'
import { useForgotPassword, useResetPassword } from '../hooks/useAuth'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

interface ForgotPasswordModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ForgotPasswordModal({ isOpen, onClose }: ForgotPasswordModalProps) {
  const [step, setStep]                     = useState<'request' | 'sent' | 'reset'>('request')
  const [submittedEmail, setSubmittedEmail] = useState('')
  const otpInputRef                         = useRef<HTMLInputElement>(null)

  const forgotPassword = useForgotPassword()
  const resetPassword  = useResetPassword()

  const requestForm = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const resetForm = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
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

  const handleRequest = (data: ForgotPasswordInput) => {
    forgotPassword.mutate(data, {
      onSuccess: () => {
        setSubmittedEmail(data.email)
        resetForm.setValue('email', data.email)
        setStep('sent')
      },
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        step === 'request' ? 'Forgot password' :
        step === 'sent'    ? 'Check your email' :
                             'Reset password'
      }
    >
      {/* Step 1 — Request OTP */}
      {step === 'request' && (
        <form onSubmit={requestForm.handleSubmit(handleRequest)} className="space-y-4">
          <p className="text-sm text-slate-500">
            Enter your email and we will send you an OTP.
          </p>
          <Input
            label="Email"
            type="email"
            placeholder="you@gmail.com"
            leftIcon={faEnvelope}
            autoComplete="email"
            error={requestForm.formState.errors.email?.message}
            {...requestForm.register('email')}
          />
          <Button type="submit" className="w-full" isLoading={forgotPassword.isPending}>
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
              We sent a 6-digit code to{' '}
              <span className="font-medium text-slate-600">{submittedEmail}</span>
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

      {/* Step 3 — Reset password */}
      {step === 'reset' && (
        <form
          onSubmit={resetForm.handleSubmit((data) =>
            resetPassword.mutate(data, { onSuccess: handleClose })
          )}
          className="space-y-4"
        >
          <input type="hidden" {...resetForm.register('email')} />

          <div className="bg-brand-50 border border-brand-100 rounded-lg px-4 py-3">
            <p className="text-sm text-brand-700">
              OTP sent to <span className="font-medium">{submittedEmail}</span>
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
            label="New password"
            type="password"
            placeholder="Min 8 chars, 1 uppercase, 1 number"
            leftIcon={faLock}
            autoComplete="new-password"
            error={resetForm.formState.errors.newPassword?.message}
            {...resetForm.register('newPassword')}
          />
          <Input
            label="Confirm new password"
            type="password"
            placeholder="Re-enter new password"
            leftIcon={faLock}
            autoComplete="new-password"
            error={resetForm.formState.errors.confirmPassword?.message}
            {...resetForm.register('confirmPassword')}
          />
          <Button type="submit" className="w-full" isLoading={resetPassword.isPending}>
            Reset password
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