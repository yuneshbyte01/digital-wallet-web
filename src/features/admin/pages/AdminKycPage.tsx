import { useState } from 'react'
import { usePendingKyc } from '../hooks/useAdmin'
import { KycReviewModal } from '../components/KycReviewModal'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Pagination } from '@/shared/components/ui/Pagination'
import { Button } from '@/shared/components/ui/Button'
import { usePagination } from '@/shared/hooks/usePagination'
import { formatDate } from '@/shared/lib/utils'
import { faIdCard } from '@fortawesome/free-solid-svg-icons'
import type { KycDetailResponse } from '../types/admin.types'

export default function AdminKycPage() {
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = usePendingKyc(page)
  const [selectedKyc, setSelectedKyc] = useState<KycDetailResponse | null>(null)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Pending KYC Reviews</h3>
          <p className="text-sm text-slate-500 mt-0.5">
            Review and approve or reject user identity verifications
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : !data?.content.length ? (
          <EmptyState
            icon={faIdCard}
            title="No pending KYC submissions"
            description="All KYC submissions have been reviewed."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  {['User ID', 'Document', 'Status', 'Submitted', 'Action'].map((h) => (
                    <th
                      key={h}
                      className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.content.map((kyc) => (
                  <tr key={kyc.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 text-slate-500 font-mono text-xs">
                      {kyc.userId.slice(0, 8)}...
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {kyc.documentType}
                      <span className="text-slate-400 font-normal ml-1">
                        #{kyc.documentId}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variant={
                        kyc.kycStatus === 'APPROVED' ? 'success' :
                        kyc.kycStatus === 'REJECTED' ? 'danger' :
                        kyc.kycStatus === 'UNDER_REVIEW' ? 'info' : 'warning'
                      }>
                        {kyc.kycStatus}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {formatDate(kyc.submittedAt)}
                    </td>
                    <td className="py-3.5 px-4">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setSelectedKyc(kyc)}
                      >
                        Review
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {data && data.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-100">
            <Pagination
              page={page + 1}
              totalPages={data.totalPages}
              onPageChange={(p) => setPage(p - 1)}
            />
          </div>
        )}
      </div>

      {selectedKyc && (
        <KycReviewModal
          kyc={selectedKyc}
          isOpen={!!selectedKyc}
          onClose={() => setSelectedKyc(null)}
        />
      )}
    </div>
  )
}