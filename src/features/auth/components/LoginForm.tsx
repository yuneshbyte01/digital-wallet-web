import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginInput } from '../schemas/auth.schemas'
import { useLogin } from '../hooks/useAuth'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { faUser, faLock, faKey } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { ForgotPasswordModal } from './ForgotPasswordModal'
import { ForgotPinModal } from './ForgotPinModal'

export function LoginForm() {
  const login = useLogin()
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false)
  const [forgotPinOpen, setForgotPinOpen]           = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const identifier = watch('identifier', '')
  const isPhone    = /^\d{10}$/.test(identifier)

  return (
    <>
      <form onSubmit={handleSubmit((data) => login.mutate(data))} className="space-y-4">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-800">Welcome back</h2>
          <p className="text-sm text-slate-500 mt-1">
            Sign in with your email or phone number
          </p>
        </div>

        <Input
          label="Email or phone number"
          type="text"
          placeholder="Email or 10-digit phone"
          leftIcon={faUser}
          autoComplete="username"
          error={errors.identifier?.message}
          {...register('identifier')}
        />

        <div className="space-y-1">
          {isPhone ? (
            <Input
              label="Transaction PIN"
              type="password"
              placeholder="4-digit PIN"
              leftIcon={faKey}
              autoComplete="current-password"
              error={errors.pin?.message}
              {...register('pin')}
            />
          ) : (
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              leftIcon={faLock}
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                isPhone ? setForgotPinOpen(true) : setForgotPasswordOpen(true)
              }
              className="text-xs text-brand-600 hover:underline"
            >
              {isPhone ? 'Forgot PIN?' : 'Forgot password?'}
            </button>
          </div>
        </div>

        {isPhone && (
          <p className="text-xs text-slate-400">
            Signing in with phone number uses your transaction PIN
          </p>
        )}

        <Button type="submit" className="w-full" isLoading={login.isPending}>
          Sign in
        </Button>

        <p className="text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-600 font-medium hover:underline">
            Register
          </Link>
        </p>
      </form>

      <ForgotPasswordModal
        isOpen={forgotPasswordOpen}
        onClose={() => setForgotPasswordOpen(false)}
      />

      <ForgotPinModal
        isOpen={forgotPinOpen}
        onClose={() => setForgotPinOpen(false)}
      />
    </>
  )
}