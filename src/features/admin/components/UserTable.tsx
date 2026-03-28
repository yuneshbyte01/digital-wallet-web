import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock, faLockOpen, faCircleCheck, faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'
import { EmptyState } from '@/shared/components/ui/EmptyState'
import { useLockUser, useUpdateKycStatus } from '../hooks/useAdmin'
import { formatDate } from '@/shared/lib/utils'
import type { AdminUser } from '../types/admin.types'
import { faUsers } from '@fortawesome/free-solid-svg-icons'

const statusVariant = {
  ACTIVE:    'success',
  LOCKED:    'danger',
  SUSPENDED: 'warning',
} as const

const kycVariant = {
  PENDING:  'warning',
  VERIFIED: 'success',
  REJECTED: 'danger',
} as const

interface UserTableProps {
  users: AdminUser[]
  isLoading: boolean
}

export function UserTable({ users, isLoading }: UserTableProps) {
  const lockUser = useLockUser()
  const updateKyc = useUpdateKycStatus()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!users.length) {
    return <EmptyState icon={faUsers} title="No users found" />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            {['Name', 'Email', 'Status', 'KYC', 'Joined', 'Actions'].map((h) => (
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
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50 transition-colors">
              <td className="py-3.5 px-4 font-medium text-slate-800">{user.fullName}</td>
              <td className="py-3.5 px-4 text-slate-500">{user.email}</td>
              <td className="py-3.5 px-4">
                <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
              </td>
              <td className="py-3.5 px-4">
                <Badge variant={kycVariant[user.kycStatus]}>{user.kycStatus}</Badge>
              </td>
              <td className="py-3.5 px-4 text-slate-500">{formatDate(user.createdAt)}</td>
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-2">
                  {/* Lock / Unlock */}
                  <button
                    onClick={() =>
                      lockUser.mutate({ userId: user.id, lock: user.status === 'ACTIVE' })
                    }
                    className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                    title={user.status === 'ACTIVE' ? 'Lock account' : 'Unlock account'}
                  >
                    <FontAwesomeIcon
                      icon={user.status === 'ACTIVE' ? faLock : faLockOpen}
                      className={`w-3.5 h-3.5 ${user.status === 'ACTIVE' ? 'text-red-500' : 'text-green-500'}`}
                    />
                  </button>

                  {/* KYC approve / reject */}
                  {user.kycStatus === 'PENDING' && (
                    <>
                      <button
                        onClick={() =>
                          updateKyc.mutate({ userId: user.id, status: 'VERIFIED' })
                        }
                        className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                        title="Approve KYC"
                      >
                        <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-green-500" />
                      </button>
                      <button
                        onClick={() =>
                          updateKyc.mutate({ userId: user.id, status: 'REJECTED' })
                        }
                        className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                        title="Reject KYC"
                      >
                        <FontAwesomeIcon icon={faCircleXmark} className="w-3.5 h-3.5 text-red-500" />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}