import { faFileInvoiceDollar } from '@fortawesome/free-solid-svg-icons'
import { formatCurrency, formatDate } from '@/shared/lib/utils'
import { Badge } from '@/shared/components/ui/Badge'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { Spinner } from '@/shared/components/ui/Spinner'
import type { LedgerEntryResponse } from '../types/wallet.types'

const entryTypeVariant: Record<
  LedgerEntryResponse['entryType'],
  'success' | 'info' | 'warning' | 'danger' | 'neutral'
> = {
  DEPOSIT:    'success',
  TRANSFER:   'info',
  REVERSAL:   'warning',
  FEE:        'neutral',
  WITHDRAWAL: 'danger',
}

interface LedgerTableProps {
  entries: LedgerEntryResponse[]
  isLoading: boolean
}

export function LedgerTable({ entries, isLoading }: LedgerTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!entries.length) {
    return (
      <EmptyState
        icon={faFileInvoiceDollar}
        title="No transactions yet"
        description="Your transaction history will appear here after your first deposit or transfer."
      />
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Type
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Description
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
          {entries.map((entry) => (
            <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
              <td className="py-3.5 px-4">
                <Badge variant={entryTypeVariant[entry.entryType]}>
                  {entry.entryType}
                </Badge>
              </td>
              <td className="py-3.5 px-4 text-slate-600">
                {entry.description || '—'}
              </td>
              <td className="py-3.5 px-4 text-slate-500">
                {formatDate(entry.createdAt)}
              </td>
              <td className="py-3.5 px-4 text-right font-medium text-slate-800">
                {formatCurrency(entry.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}