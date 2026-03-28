import { useAdminWallets, useFreezeWallet } from '../hooks/useAdmin'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { Pagination } from '@/shared/components/ui/Pagination'
import { usePagination } from '@/shared/hooks/usePagination'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock, faLockOpen } from '@fortawesome/free-solid-svg-icons'

export default function AdminWalletsPage() {
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = useAdminWallets(page)
  const freezeWallet = useFreezeWallet()

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">All wallets</h3>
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
                {['Wallet ID', 'Currency', 'Status', 'Action'].map((h) => (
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
              {(data?.content ?? []).map((wallet) => (
                <tr key={wallet.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-xs">
                    {wallet.id.slice(0, 8)}...
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-800">
                    {wallet.currency}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={wallet.status === 'ACTIVE' ? 'success' : 'danger'}>
                      {wallet.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => freezeWallet.mutate(wallet.id)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                      title={wallet.status === 'ACTIVE' ? 'Freeze wallet' : 'Unfreeze wallet'}
                    >
                      <FontAwesomeIcon
                        icon={wallet.status === 'ACTIVE' ? faLock : faLockOpen}
                        className={`w-3.5 h-3.5 ${wallet.status === 'ACTIVE' ? 'text-red-500' : 'text-green-500'}`}
                      />
                    </button>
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