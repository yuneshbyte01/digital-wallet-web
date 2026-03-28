import { Link } from 'react-router-dom'
import { faClockRotateLeft } from '@fortawesome/free-solid-svg-icons'
import { TransferStatusBadge } from './TransferStatusBadge'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Spinner } from '@/shared/components/ui/Spinner'
import { formatCurrency, formatDate } from '@/shared/lib/utils'
import type { TransferResponse } from '../types/transfer.types'

interface TransferHistoryProps {
  transfers: TransferResponse[]
  isLoading: boolean
}

export function TransferHistory({ transfers, isLoading }: TransferHistoryProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!transfers.length) {
    return (
      <EmptyState
        icon={faClockRotateLeft}
        title="No transfers yet"
        description="Your transfer history will appear here."
      />
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Status
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Note
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Date
            </th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Amount
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {transfers.map((t) => (
            <tr key={t.id} className="hover:bg-slate-50 transition-colors">
              <td className="py-3.5 px-4">
                <TransferStatusBadge status={t.status} />
              </td>
              <td className="py-3.5 px-4 text-slate-600">
                {t.note || '—'}
              </td>
              <td className="py-3.5 px-4 text-slate-500">
                {formatDate(t.createdAt)}
              </td>
              <td className="py-3.5 px-4 text-right font-medium text-slate-800">
                <Link
                  to={`/transfers/${t.id}`}
                  className="hover:text-brand-600 transition-colors"
                >
                  {formatCurrency(t.amount)}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}   