import { useAuditLogs } from '../hooks/useAdmin'
import { Spinner } from '@/shared/components/ui/Spinner'
import { Pagination } from '@/shared/components/ui/Pagination'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { usePagination } from '@/shared/hooks/usePagination'
import { formatDate } from '@/shared/lib/utils'
import { faScaleBalanced } from '@fortawesome/free-solid-svg-icons'

export default function AuditLogsPage() {
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = useAuditLogs(page)

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Audit logs</h3>
        <p className="text-sm text-slate-500 mt-0.5">All sensitive actions across the platform</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : !data?.content.length ? (
        <EmptyState icon={faScaleBalanced} title="No audit logs yet" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {['Action', 'User ID', 'IP Address', 'Date'].map((h) => (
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
              {data.content.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-800">{log.action}</td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-xs">
                    {log.userId.slice(0, 8)}...
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{log.ipAddress}</td>
                  <td className="py-3.5 px-4 text-slate-500">{formatDate(log.createdAt)}</td>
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