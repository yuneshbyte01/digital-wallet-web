import { useAdminTransfers, useReverseTransfer } from '../hooks/useAdmin'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { Pagination } from '@/shared/components/ui/Pagination'
import { usePagination } from '@/shared/hooks/usePagination'
import { Button } from '@/shared/components/ui/Button'
import { formatCurrency, formatDate } from '@/shared/lib/utils'

const statusVariant = {
  COMPLETED: 'success',
  PENDING:   'info',
  FAILED:    'danger',
  REVERSED:  'warning',
} as const

export default function AdminTransfersPage() {
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = useAdminTransfers(page)
  const reverseTransfer = useReverseTransfer()

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">All transfers</h3>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {['Amount', 'Status', 'Note', 'Date', 'Action'].map((h) => (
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
              {(data?.content ?? []).map((transfer) => (
                <tr key={transfer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-800">
                    {formatCurrency(transfer.amount)}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={statusVariant[transfer.status]}>
                      {transfer.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{transfer.note || '—'}</td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {formatDate(transfer.createdAt)}
                  </td>
                  <td className="py-3.5 px-4">
                    {transfer.status === 'COMPLETED' && (
                      <Button
                        size="sm"
                        variant="danger"
                        isLoading={reverseTransfer.isPending}
                        onClick={() => reverseTransfer.mutate(transfer.id)}
                      >
                        Reverse
                      </Button>
                    )}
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
  )
}