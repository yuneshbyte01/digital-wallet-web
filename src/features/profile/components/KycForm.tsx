import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef, useEffect } from 'react'
import { kycSchema, type KycInput } from '../schemas/profile.schemas'
import { useKyc, useSubmitKyc, useUploadDocumentPhoto } from '../hooks/useProfile'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUser,
  faLocationDot,
  faFileLines,
  faCloudArrowUp,
  faFileCircleCheck,
  faChevronLeft,
  faChevronRight,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import type { UserProfile } from '../types/profile.types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')

function resolveFileUrl(path: string | null | undefined): string | null {
  if (!path) return null
  return path.startsWith('http') ? path : `${BASE_URL}/${path}`
}

const kycVariant = {
  NOT_SUBMITTED: 'neutral',
  PENDING:       'warning',
  UNDER_REVIEW:  'info',
  APPROVED:      'success',
  REJECTED:      'danger',
} as const

const selectClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500'

const STEPS = [
  { number: 1, label: 'Personal Details', next: 'Address Details',  icon: faUser },
  { number: 2, label: 'Address Details',  next: 'Document Details', icon: faLocationDot },
  { number: 3, label: 'Document Details', next: 'Confirmation',     icon: faFileLines },
]

interface KycFormProps {
  profile: UserProfile
}

export function KycForm({ profile }: KycFormProps) {
  const { data: kycDetails, isLoading: kycLoading } = useKyc()
  const submitKyc      = useSubmitKyc()
  const uploadDocument = useUploadDocumentPhoto()
  const fileInputRef   = useRef<HTMLInputElement>(null)

  const [fileName, setFileName]       = useState<string | null>(null)
  const [docPreview, setDocPreview]   = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(1)

  const isApproved     = profile.kycStatus === 'APPROVED'
  const isNotSubmitted = profile.kycStatus === 'NOT_SUBMITTED'
  const showForm       = !isApproved

  const existingDocUrl = resolveFileUrl(kycDetails?.documentPicturePath)

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm<KycInput>({
    resolver: zodResolver(kycSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (kycDetails && !isNotSubmitted) {
      reset({
        dateOfBirth:         kycDetails.dateOfBirth,
        address:             kycDetails.address,
        fatherName:          kycDetails.fatherName,
        motherName:          kycDetails.motherName,
        grandfatherName:     kycDetails.grandfatherName,
        maritalStatus:       kycDetails.maritalStatus,
        spouseName:          kycDetails.spouseName ?? undefined,
        documentType:        kycDetails.documentType as KycInput['documentType'],
        documentId:          kycDetails.documentId,
        documentIssueDate:   kycDetails.documentIssueDate,
        documentIssuedPlace: kycDetails.documentIssuedPlace,
      })
    }
  }, [kycDetails, isNotSubmitted, reset])

  const maritalStatus = watch('maritalStatus')

  const handleNext = async () => {
    let fields: (keyof KycInput)[] = []
    if (currentStep === 1) {
      fields = ['dateOfBirth', 'fatherName', 'motherName', 'grandfatherName', 'maritalStatus']
      if (maritalStatus === 'MARRIED') fields.push('spouseName')
    }
    if (currentStep === 2) fields = ['address']
    const valid = await trigger(fields)
    if (valid) setCurrentStep((s) => s + 1)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    if (file.type !== 'application/pdf') {
      setDocPreview(URL.createObjectURL(file))
    } else {
      setDocPreview(null)
    }
    uploadDocument.mutate(file)
  }

  const clearFile = () => {
    setFileName(null)
    setDocPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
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
            {isApproved
              ? 'Your identity has been verified'
              : isNotSubmitted
              ? 'Complete all 3 steps to verify your identity'
              : 'Your KYC submission — you can update and resubmit'}
          </p>
        </div>
        <Badge variant={kycVariant[profile.kycStatus]}>
          {profile.kycStatus.replace(/_/g, ' ')}
        </Badge>
      </div>

      {/* ── APPROVED ─────────────────────────────────────────────────── */}
      {isApproved && (
        <div className="p-6 flex items-center gap-3 text-green-600">
          <FontAwesomeIcon icon={faFileCircleCheck} className="w-5 h-5" />
          <p className="text-sm font-medium">
            Your identity has been verified. No further action required.
          </p>
        </div>
      )}

      {/* ── FORM ─────────────────────────────────────────────────────── */}
      {showForm && (
        <form onSubmit={handleSubmit((data) => submitKyc.mutate(data))} className="p-6">

          {/* Rejection notice */}
          {profile.kycStatus === 'REJECTED' && kycDetails?.rejectionReason && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-5">
              <p className="text-sm font-medium text-red-700 mb-0.5">KYC rejected</p>
              <p className="text-sm text-red-600">{kycDetails.rejectionReason}</p>
            </div>
          )}

          {/* Pending / under review notice */}
          {(profile.kycStatus === 'PENDING' || profile.kycStatus === 'UNDER_REVIEW') && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-5">
              <p className="text-sm text-amber-700">
                {profile.kycStatus === 'UNDER_REVIEW'
                  ? 'Your KYC is currently under review. You can still update and resubmit.'
                  : 'Your KYC is pending review. You can update and resubmit if needed.'}
              </p>
            </div>
          )}

          {/* Step indicator */}
          <div className="flex items-center justify-between mb-8">
            {STEPS.map((step, idx) => {
              const isActive    = currentStep === step.number
              const isCompleted = currentStep > step.number
              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                      isCompleted
                        ? 'bg-brand-600 text-white'
                        : isActive
                        ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      {isCompleted ? (
                        <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
                          <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <FontAwesomeIcon icon={step.icon} className="w-4 h-4" />
                      )}
                    </div>
                    <p className={`text-xs mt-1.5 font-medium text-center whitespace-nowrap ${
                      isActive || isCompleted ? 'text-brand-700' : 'text-slate-400'
                    }`}>
                      {step.label}
                    </p>
                    {isActive && (
                      <p className="text-xs text-slate-400 text-center whitespace-nowrap">
                        Next: {step.next}
                      </p>
                    )}
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-3 mb-5 transition-colors ${
                      currentStep > step.number ? 'bg-brand-600' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>

          {/* ── Step 1 — Personal Details ──────────────────────────── */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800">Personal Information</h4>
              </div>

              <div className="bg-slate-50 rounded-lg px-4 py-2.5 text-sm text-slate-500">
                Country of Residence:{' '}
                <span className="font-medium text-slate-700">Nepal</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Father's name"
                  type="text"
                  placeholder="Ram Timsina"
                  error={errors.fatherName?.message}
                  {...register('fatherName')}
                />
                <Input
                  label="Mother's name"
                  type="text"
                  placeholder="Sita Timsina"
                  error={errors.motherName?.message}
                  {...register('motherName')}
                />
                <Input
                  label="Grandfather's name"
                  type="text"
                  placeholder="Hari Timsina"
                  error={errors.grandfatherName?.message}
                  {...register('grandfatherName')}
                />
              </div>

              <Input
                label="Date of birth"
                type="date"
                error={errors.dateOfBirth?.message}
                {...register('dateOfBirth')}
              />

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Marital status
                </label>
                <select className={selectClass} {...register('maritalStatus')}>
                  <option value="">Select status</option>
                  <option value="SINGLE">Single</option>
                  <option value="MARRIED">Married</option>
                </select>
                {errors.maritalStatus && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.maritalStatus.message}</p>
                )}
              </div>

              {maritalStatus === 'MARRIED' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                </div>
              )}
            </div>
          )}

          {/* ── Step 2 — Address Details ───────────────────────────── */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800">Address Details</h4>
              </div>

              <div className="bg-slate-50 rounded-lg px-4 py-2.5 text-sm text-slate-500">
                Country: <span className="font-medium text-slate-700">Nepal</span>
              </div>

              <Input
                label="Current address"
                type="text"
                placeholder="e.g. Baneshwor, Kathmandu"
                error={errors.address?.message}
                {...register('address')}
              />

              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                Make sure your address matches the address on your identity document.
              </p>
            </div>
          )}

          {/* ── Step 3 — Document Details ──────────────────────────── */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800">Document Details</h4>
              </div>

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
                    <p className="mt-1.5 text-xs text-red-500">{errors.documentType.message}</p>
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

              {/* Document photo */}
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">
                  Document photo
                </p>

                {/* Existing photo from server — shown when no new upload */}
                {existingDocUrl && !docPreview && !fileName && (
                  <div className="mb-3 relative rounded-xl overflow-hidden border border-slate-200">
                    <img
                      src={existingDocUrl}
                      alt="Current document"
                      className="w-full max-h-52 object-contain bg-slate-50"
                    />
                    <div className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
                      Current document
                    </div>
                  </div>
                )}

                {/* New image preview after upload */}
                {docPreview && (
                  <div className="mb-3 relative rounded-xl overflow-hidden border border-slate-200">
                    <img
                      src={docPreview}
                      alt="New document"
                      className="w-full max-h-52 object-contain bg-slate-50"
                    />
                    <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
                      New document
                    </div>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="absolute top-2 right-2 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                )}

                {/* Upload area — hidden when new image preview is shown */}
                {!docPreview && (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:border-brand-400 hover:bg-brand-50 transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faCloudArrowUp}
                      className="w-6 h-6 text-slate-300 mx-auto mb-1.5"
                    />
                    {uploadDocument.isPending ? (
                      <div className="flex items-center justify-center gap-2">
                        <Spinner size="sm" />
                        <p className="text-sm text-slate-500">Uploading...</p>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm font-medium text-slate-600">
                          {existingDocUrl
                            ? 'Click to replace document photo'
                            : 'Click to upload document photo'}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          JPEG, PNG, or PDF — max 5MB
                        </p>
                      </>
                    )}
                  </div>
                )}

                {/* PDF filename chip */}
                {!docPreview && fileName && !uploadDocument.isPending && (
                  <div className="mt-2 flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2">
                    <p className="text-sm text-slate-600 truncate">{fileName}</p>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="ml-2 text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
                    >
                      <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-5 border-t border-slate-100">
            <Button
              type="button"
              variant="secondary"
              leftIcon={faChevronLeft}
              onClick={() => setCurrentStep((s) => s - 1)}
              className={currentStep === 1 ? 'invisible' : ''}
            >
              Back
            </Button>

            {currentStep < 3 ? (
              <Button
                type="button"
                rightIcon={faChevronRight}
                onClick={handleNext}
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                isLoading={submitKyc.isPending}
              >
                {isNotSubmitted ? 'Submit KYC' : 'Resubmit KYC'}
              </Button>
            )}
          </div>

        </form>
      )}
    </div>
  )
}