import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { kycSchema, type KycInput } from '../schemas/profile.schemas'
import { useKyc, useSubmitKyc, useUploadDocumentPhoto } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCloudArrowUp, faFileCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { useRef, useState } from 'react'
import type { UserProfile } from '../types/profile.types'

const kycVariant = {
  NOT_SUBMITTED: 'neutral',
  PENDING:       'warning',
  UNDER_REVIEW:  'info',
  APPROVED:      'success',
  REJECTED:      'danger',
} as const

const selectClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500'

interface KycFormProps {
  profile: UserProfile
}

export function KycForm({ profile }: KycFormProps) {
  const { data: kycDetails, isLoading: kycLoading } = useKyc()
  const submitKyc       = useSubmitKyc()
  const uploadDocument  = useUploadDocumentPhoto()
  const fileInputRef    = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<KycInput>({
    resolver: zodResolver(kycSchema),
    defaultValues: kycDetails
      ? {
          dateOfBirth:         kycDetails.dateOfBirth,
          address:             kycDetails.address,
          fatherName:          kycDetails.fatherName,
          motherName:          kycDetails.motherName,
          grandfatherName:     kycDetails.grandfatherName,
          maritalStatus:       kycDetails.maritalStatus,
          spouseName:          kycDetails.spouseName,
          documentType:        kycDetails.documentType as KycInput['documentType'],
          documentId:          kycDetails.documentId,
          documentIssueDate:   kycDetails.documentIssueDate,
          documentIssuedPlace: kycDetails.documentIssuedPlace,
        }
      : undefined,
  })

  const maritalStatus = watch('maritalStatus')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    uploadDocument.mutate(file)
  }

  if (kycLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-8 flex justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100">

      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-800">KYC verification</h3>
          <p className="text-sm text-slate-500 mt-0.5">
            Submit your identity documents for verification
          </p>
        </div>
        <Badge variant={kycVariant[profile.kycStatus]}>
          {profile.kycStatus.replace('_', ' ')}
        </Badge>
      </div>

      {/* Approved state */}
      {profile.kycStatus === 'APPROVED' ? (
        <div className="p-6 flex items-center gap-3 text-green-600">
          <FontAwesomeIcon icon={faFileCircleCheck} className="w-5 h-5" />
          <p className="text-sm font-medium">
            Your identity has been verified. No further action required.
          </p>
        </div>

      ) : (
        <form
          onSubmit={handleSubmit((data) => submitKyc.mutate(data))}
          className="p-6 space-y-5"
        >

          {/* Rejection notice */}
          {profile.kycStatus === 'REJECTED' && kycDetails?.rejectionReason && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              <p className="text-sm font-medium text-red-700 mb-0.5">KYC rejected</p>
              <p className="text-sm text-red-600">{kycDetails.rejectionReason}</p>
            </div>
          )}

          {/* Under review notice */}
          {profile.kycStatus === 'UNDER_REVIEW' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
              <p className="text-sm text-blue-700">
                Your KYC is currently under review by our team.
              </p>
            </div>
          )}

          {/* ── Personal information ─────────────────────────────── */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3">
              Personal information
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Date of birth"
                type="date"
                error={errors.dateOfBirth?.message}
                {...register('dateOfBirth')}
              />
              <Input
                label="Address"
                type="text"
                placeholder="Kathmandu, Nepal"
                error={errors.address?.message}
                {...register('address')}
              />
            </div>
          </div>

          {/* ── Family information ───────────────────────────────── */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3">
              Family information
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Father's name"
                type="text"
                error={errors.fatherName?.message}
                {...register('fatherName')}
              />
              <Input
                label="Mother's name"
                type="text"
                error={errors.motherName?.message}
                {...register('motherName')}
              />
              <Input
                label="Grandfather's name"
                type="text"
                error={errors.grandfatherName?.message}
                {...register('grandfatherName')}
              />
            </div>
          </div>

          {/* ── Marital status ───────────────────────────────────── */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3">
              Marital status
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Status
                </label>
                <select className={selectClass} {...register('maritalStatus')}>
                  <option value="">Select status</option>
                  <option value="SINGLE">Single</option>
                  <option value="MARRIED">Married</option>
                </select>
                {errors.maritalStatus && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.maritalStatus.message}
                  </p>
                )}
              </div>

              {maritalStatus === 'MARRIED' && (
                <>
                  <Input
                    label="Spouse name"
                    type="text"
                    error={errors.spouseName?.message}
                    {...register('spouseName')}
                  />
                  <Input
                    label="Spouse phone (optional)"
                    type="tel"
                    placeholder="98XXXXXXXX"
                    error={errors.spousePhone?.message}
                    {...register('spousePhone')}
                  />
                </>
              )}
            </div>
          </div>

          {/* ── Document information ─────────────────────────────── */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3">
              Document details
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Document type
                </label>
                <select className={selectClass} {...register('documentType')}>
                  <option value="">Select type</option>
                  <option value="CITIZENSHIP">Citizenship</option>
                  <option value="PASSPORT">Passport</option>
                  <option value="DRIVING_LICENSE">Driving License</option>
                  <option value="NATIONAL_ID">National ID</option>
                </select>
                {errors.documentType && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.documentType.message}
                  </p>
                )}
              </div>

              <Input
                label="Document ID"
                type="text"
                placeholder="123-456-789"
                error={errors.documentId?.message}
                {...register('documentId')}
              />

              <Input
                label="Issue date"
                type="date"
                error={errors.documentIssueDate?.message}
                {...register('documentIssueDate')}
              />

              <Input
                label="Issued place"
                type="text"
                placeholder="Kathmandu"
                error={errors.documentIssuedPlace?.message}
                {...register('documentIssuedPlace')}
              />
            </div>
          </div>

          {/* ── Document photo upload ────────────────────────────── */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3">
              Document photo
            </p>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-brand-400 hover:bg-brand-50 transition-colors"
            >
              <FontAwesomeIcon
                icon={faCloudArrowUp}
                className="w-8 h-8 text-slate-300 mx-auto mb-2"
              />
              {uploadDocument.isPending ? (
                <div className="flex items-center justify-center gap-2">
                  <Spinner size="sm" />
                  <p className="text-sm text-slate-500">Uploading...</p>
                </div>
              ) : fileName ? (
                <p className="text-sm text-green-600 font-medium">{fileName}</p>
              ) : (
                <>
                  <p className="text-sm font-medium text-slate-600">
                    Click to upload document photo
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    JPEG, PNG, or PDF — max 5MB
                  </p>
                </>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,application/pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          <Button
            type="submit"
            isLoading={submitKyc.isPending}
            className="w-full sm:w-auto"
          >
            Submit KYC
          </Button>

        </form>
      )}
    </div>
  )
}