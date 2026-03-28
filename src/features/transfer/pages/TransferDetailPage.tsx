import { useParams, Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { useTransferDetail } from '../hooks/useTransferDetail'
import { TransferStatusBadge } from '../components/TransferStatusBadge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { formatCurrency, formatDate } from '@/shared/lib/utils'

export default function TransferDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: transfer, isLoading } = useTransferDetail(id ?? '')

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!transfer) {
    return (
      <div className="text-center py-32 text-slate-500">
        Transfer not found
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <Link
        to="/transfers"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
        Back to transfers
      </Link>

      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Transfer details</h2>
          <TransferStatusBadge status={transfer.status} />
        </div>

        <div className="text-3xl font-bold text-slate-900">
          {formatCurrency(transfer.amount)}
        </div>

        <div className="divide-y divide-slate-50 text-sm">
          {[
            { label: 'Transfer ID', value: transfer.id },
            { label: 'Created', value: formatDate(transfer.createdAt) },
            { label: 'Completed', value: transfer.completedAt ? formatDate(transfer.completedAt) : '—' },
            { label: 'Note', value: transfer.note || '—' },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between py-3">
              <span className="text-slate-500">{label}</span>
              <span className="font-medium text-slate-800 text-right max-w-xs break-all">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}