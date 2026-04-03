import { useState } from 'react'
import { Modal } from '@/shared/components/ui/Modal'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { useReviewKyc } from '../hooks/useAdmin'
import { formatDate } from '@/shared/lib/utils'
import { faCircleCheck, faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import type { KycDetailResponse } from '../types/admin.types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')

function resolveFileUrl(path: string | null | undefined): string | null {
  if (!path) return null
  return path.startsWith('http') ? path : `${BASE_URL}/${path}`
}

interface KycReviewModalProps {
  kyc: KycDetailResponse
  isOpen: boolean
  onClose: () => void
}

export function KycReviewModal({ kyc, isOpen, onClose }: KycReviewModalProps) {
  const reviewKyc = useReviewKyc()
  const [rejectionReason, setRejectionReason] = useState('')
  const [showRejectInput, setShowRejectInput] = useState(false)

  const documentUrl = resolveFileUrl(kyc.documentPicturePath)

  const handleApprove = () => {
    reviewKyc.mutate(
      { userId: kyc.userId, data: { status: 'APPROVED' } },
      { onSuccess: onClose }
    )
  }

  const handleReject = () => {
    if (!rejectionReason.trim()) return
    reviewKyc.mutate(
      { userId: kyc.userId, data: { status: 'REJECTED', rejectionReason } },
      { onSuccess: onClose }
    )
  }

  const row = (label: string, value: string | null | undefined) => (
    <div className="flex justify-between py-2 border-b border-slate-50 text-sm">
      <span className="text-slate-500 w-40 flex-shrink-0">{label}</span>
      <span className="font-medium text-slate-800 text-right">{value || '—'}</span>
    </div>
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="KYC Review" size="lg">
      <div className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">

        {/* Status badge */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">Submitted: {formatDate(kyc.submittedAt)}</p>
          <Badge variant={
            kyc.kycStatus === 'APPROVED' ? 'success' :
            kyc.kycStatus === 'REJECTED' ? 'danger' :
            kyc.kycStatus === 'UNDER_REVIEW' ? 'info' : 'warning'
          }>
            {kyc.kycStatus}
          </Badge>
        </div>

        {/* Personal details */}
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Personal Details
          </p>
          {row('Date of Birth', kyc.dateOfBirth)}
          {row('Address', kyc.address)}
          {row('Father\'s Name', kyc.fatherName)}
          {row('Mother\'s Name', kyc.motherName)}
          {row('Grandfather\'s Name', kyc.grandfatherName)}
          {row('Marital Status', kyc.maritalStatus)}
          {kyc.maritalStatus === 'MARRIED' && row('Spouse Name', kyc.spouseName)}
          {kyc.maritalStatus === 'MARRIED' && row('Spouse Phone', kyc.spousePhone)}
        </div>

        {/* Document details */}
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Document Details
          </p>
          {row('Document Type', kyc.documentType)}
          {row('Document ID', kyc.documentId)}
          {row('Issue Date', kyc.documentIssueDate)}
          {row('Issued Place', kyc.documentIssuedPlace)}
        </div>

        {/* Document photo */}
        {documentUrl && (
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Document Photo
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-200">
              <img
                src={documentUrl}
                alt="KYC document"
                className="w-full max-h-64 object-contain bg-slate-50"
              />
            </div>
          </div>
        )}

        {/* Rejection reason input */}
        {showRejectInput && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Rejection reason <span className="text-red-500">*</span>
            </label>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. Document photo is blurry, information mismatch..."
              rows={3}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 resize-none"
            />
          </div>
        )}

        {/* Action buttons — only show if not already reviewed */}
        {(kyc.kycStatus === 'PENDING' || kyc.kycStatus === 'UNDER_REVIEW') && (
          <div className="flex gap-3 pt-2">
            {!showRejectInput ? (
              <>
                <Button
                  className="flex-1"
                  leftIcon={faCircleCheck}
                  isLoading={reviewKyc.isPending}
                  onClick={handleApprove}
                >
                  Approve
                </Button>
                <Button
                  variant="danger"
                  className="flex-1"
                  leftIcon={faCircleXmark}
                  onClick={() => setShowRejectInput(true)}
                >
                  Reject
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => {
                    setShowRejectInput(false)
                    setRejectionReason('')
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  className="flex-1"
                  leftIcon={faCircleXmark}
                  isLoading={reviewKyc.isPending}
                  disabled={!rejectionReason.trim()}
                  onClick={handleReject}
                >
                  Confirm Reject
                </Button>
              </>
            )}
          </div>
        )}

        {/* Already reviewed state */}
        {kyc.kycStatus === 'APPROVED' && (
          <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm text-green-700">
            This KYC was approved on {kyc.reviewedAt ? formatDate(kyc.reviewedAt) : '—'}
          </div>
        )}

        {kyc.kycStatus === 'REJECTED' && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            <p className="text-sm font-medium text-red-700 mb-0.5">Rejected</p>
            <p className="text-sm text-red-600">{kyc.rejectionReason}</p>
          </div>
        )}

      </div>
    </Modal>
  )
}