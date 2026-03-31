import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginInput } from '../schemas/auth.schemas'
import { useLogin } from '../hooks/useAuth'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { faUser, faLock, faKey } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

export function LoginForm() {
  const login = useLogin()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const identifier = watch('identifier', '')
  const isPhone = /^\d{10}$/.test(identifier)

  return (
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
        error={errors.identifier?.message}
        {...register('identifier')}
      />

      {isPhone ? (
        <Input
          label="Transaction PIN"
          type="password"
          placeholder="4-digit PIN"
          leftIcon={faKey}
          error={errors.pin?.message}
          {...register('pin')}
        />
      ) : (
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          leftIcon={faLock}
          error={errors.password?.message}
          {...register('password')}
        />
      )}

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
  )
}