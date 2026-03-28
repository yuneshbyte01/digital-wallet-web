import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterInput } from '../schemas/auth.schemas'
import { useRegister } from '../hooks/useAuth'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { faUser, faEnvelope, faLock, faPhone } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

export function RegisterForm() {
  const register_ = useRegister()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  return (
    <form onSubmit={handleSubmit((data) => register_.mutate(data))} className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-800">Create account</h2>
        <p className="text-sm text-slate-500 mt-1">Start your digital wallet journey</p>
      </div>

      <Input
        label="Full name"
        type="text"
        placeholder="Yunesh Timsina"
        leftIcon={faUser}
        error={errors.fullName?.message}
        {...register('fullName')}
      />

      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        leftIcon={faEnvelope}
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Password"
        type="password"
        placeholder="Min 8 chars, 1 uppercase, 1 number"
        leftIcon={faLock}
        error={errors.password?.message}
        {...register('password')}
      />

      <Input
        label="Phone"
        type="tel"
        placeholder="98XXXXXXXX"
        leftIcon={faPhone}
        error={errors.phone?.message}
        {...register('phone')}
      />

      <Button
        type="submit"
        className="w-full"
        isLoading={register_.isPending}
      >
        Create account
      </Button>

      <p className="text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-600 font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  )
}