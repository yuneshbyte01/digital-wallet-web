import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faIdCard } from '@fortawesome/free-solid-svg-icons'
import { kycSchema, type KycInput } from '../schemas/profile.schemas'
import { useSubmitKyc } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import type { UserProfile } from '../types/profile.types'

const kycVariant = {
  PENDING:  'warning',
  VERIFIED: 'success',
  REJECTED: 'danger',
} as const

interface KycFormProps {
  profile: UserProfile
}

export function KycForm({ profile }: KycFormProps) {
  const submitKyc = useSubmitKyc()

  const { register, handleSubmit, formState: { errors } } = useForm<KycInput>({
    resolver: zodResolver(kycSchema),
  })

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800">KYC verification</h3>
        <Badge variant={kycVariant[profile.kycStatus]}>{profile.kycStatus}</Badge>
      </div>

      {profile.kycStatus === 'VERIFIED' ? (
        <div className="p-6">
          <p className="text-sm text-slate-500">
            Your identity has been verified. No further action required.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit((data) => submitKyc.mutate(data))}
          className="p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Document type
            </label>
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              {...register('docType')}
            >
              <option value="">Select document type</option>
              <option value="CITIZENSHIP">Citizenship</option>
              <option value="PASSPORT">Passport</option>
              <option value="DRIVING_LICENSE">Driving License</option>
              <option value="NATIONAL_ID">National ID</option>
            </select>
            {errors.docType && (
              <p className="mt-1.5 text-xs text-red-500">{errors.docType.message}</p>
            )}
          </div>

          <Input
            label="Document number"
            leftIcon={faIdCard}
            placeholder="Enter document number"
            error={errors.docNumber?.message}
            {...register('docNumber')}
          />

          {profile.kycStatus === 'PENDING' && (
            <p className="text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
              Your KYC is under review. You can resubmit if needed.
            </p>
          )}

          <Button type="submit" isLoading={submitKyc.isPending}>
            Submit KYC
          </Button>
        </form>
      )}
    </div>
  )
}