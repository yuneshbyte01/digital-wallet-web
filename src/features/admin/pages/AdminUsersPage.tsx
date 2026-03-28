import { useState } from 'react'
import { useAdminUsers } from '../hooks/useAdmin'
import { UserTable } from '../components/UserTable'
import { usePagination } from '@/shared/hooks/usePagination'
import { Pagination } from '@/shared/components/ui/Pagination'
import { useDebounce } from '@/shared/hooks/useDebounce'

export default function AdminUsersPage() {
  const [search, setSearch] = useState('')
  const _debouncedSearch = useDebounce(search, 500)
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = useAdminUsers(page)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-800">All users</h3>
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-brand-500 w-52"
          />
        </div>

        <UserTable users={data?.content ?? []} isLoading={isLoading} />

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
    </div>
  )
}