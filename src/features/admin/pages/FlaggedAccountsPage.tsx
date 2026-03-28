import { useFlaggedAccounts } from '../hooks/useAdmin'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { formatDate } from '@/shared/lib/utils'
import { faFlag } from '@fortawesome/free-solid-svg-icons'

export default function FlaggedAccountsPage() {
  const { data: accounts, isLoading } = useFlaggedAccounts()

  return (
    <div className="bg-white rounded-2xl border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Flagged accounts</h3>
        <p className="text-sm text-slate-500 mt-0.5">
          Accounts flagged by the nightly fraud detection job
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : !accounts?.length ? (
        <EmptyState
          icon={faFlag}
          title="No flagged accounts"
          description="No accounts have been flagged by the fraud detection job."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {['Name', 'Email', 'Status', 'KYC', 'Joined'].map((h) => (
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
              {accounts.map((account) => (
                <tr key={account.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-800">{account.fullName}</td>
                  <td className="py-3.5 px-4 text-slate-500">{account.email}</td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        account.status === 'ACTIVE' ? 'success' :
                        account.status === 'LOCKED' ? 'danger' : 'warning'
                      }
                    >
                      {account.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        account.kycStatus === 'VERIFIED' ? 'success' :
                        account.kycStatus === 'REJECTED' ? 'danger' : 'warning'
                      }
                    >
                      {account.kycStatus}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {formatDate(account.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}