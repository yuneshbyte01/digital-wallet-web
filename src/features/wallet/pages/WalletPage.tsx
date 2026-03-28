import { useState } from 'react'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { BalanceCard } from '../components/BalanceCard'
import { DepositModal } from '../components/DepositModal'
import { LedgerTable } from '../components/LedgerTable'
import { useLedgerEntries } from '../hooks/useLedgerEntries'
import { usePagination } from '@/shared/hooks/usePagination'
import { Pagination } from '@/shared/components/ui/Pagination'
import { Button } from '@/shared/components/ui/Button'

export default function WalletPage() {
  const [isDepositOpen, setIsDepositOpen] = useState(false)
  const { page, setPage } = usePagination(0)
  const { data, isLoading } = useLedgerEntries(page)

  return (
    <div className="space-y-6">
      {/* Balance */}
      <BalanceCard />

      {/* Ledger */}
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Transaction history</h3>
          <Button
            size="sm"
            leftIcon={faPlus}
            onClick={() => setIsDepositOpen(true)}
          >
            Deposit
          </Button>
        </div>

        <LedgerTable
          entries={data?.content ?? []}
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

      <DepositModal
        isOpen={isDepositOpen}
        onClose={() => setIsDepositOpen(false)}
      />
    </div>
  )
}