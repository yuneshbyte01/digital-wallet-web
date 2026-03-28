import { TransferForm } from '../components/TransferForm'
import { TransferHistory } from '../components/TransferHistory'
import { useTransferHistory } from '../hooks/useTransferHistory'
import { usePagination } from '@/shared/hooks/usePagination'
import { Pagination } from '@/shared/components/ui/Pagination'

export default function TransferPage() {
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = useTransferHistory(page)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Transfer form */}
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Send money</h3>
          <p className="text-sm text-slate-500 mt-0.5">Transfer funds to any registered user</p>
        </div>
        <div className="p-6">
          <TransferForm />
        </div>
      </div>

      {/* Transfer history */}
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Transfer history</h3>
        </div>
        <TransferHistory
          transfers={data?.content ?? []}
          isLoading={isLoading}
        />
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