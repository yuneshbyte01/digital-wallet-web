import { useState } from 'react'
import { faPlus, faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { BalanceCard } from '../components/BalanceCard'
import { DepositModal } from '../components/DepositModal'
import { LedgerTable } from '../components/LedgerTable'
import { useLedgerEntries } from '../hooks/useLedgerEntries'
import { Button } from '@/shared/components/ui/Button'

export default function DashboardPage() {
  const [isDepositOpen, setIsDepositOpen] = useState(false)
  const { data, isLoading } = useLedgerEntries(0)
  const recentEntries = data?.content.slice(0, 5) ?? []

  return (
    <div className="space-y-6">
      {/* Balance card */}
      <BalanceCard />

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          leftIcon={faPlus}
          onClick={() => setIsDepositOpen(true)}
          className="w-full justify-center"
        >
          Deposit
        </Button>
        <Link to="/transfers">
          <Button
            variant="secondary"
            leftIcon={faPaperPlane}
            className="w-full justify-center"
          >
            Transfer
          </Button>
        </Link>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Recent transactions</h3>
          <Link to="/wallet" className="text-sm text-brand-600 font-medium hover:underline">
            View all
          </Link>
        </div>
        <LedgerTable entries={recentEntries} isLoading={isLoading} />
      </div>

      <DepositModal
        isOpen={isDepositOpen}
        onClose={() => setIsDepositOpen(false)}
      />
    </div>
  )
}