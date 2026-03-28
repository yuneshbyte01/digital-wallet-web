import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWallet, faArrowRotateRight } from '@fortawesome/free-solid-svg-icons'
import { useQueryClient } from '@tanstack/react-query'
import { useWallet } from '../hooks/useWallet'
import { formatCurrency } from '@/shared/lib/utils'
import { queryKeys } from '@/shared/lib/queryKeys'
import { Badge } from '@/shared/components/ui/Badge'
import { Spinner } from '@/shared/components/ui/Spinner'

export function BalanceCard() {
  const { data: wallet, isLoading } = useWallet()
  const queryClient = useQueryClient()

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.wallet.me() })
  }

  if (isLoading) {
    return (
      <div className="bg-brand-900 rounded-2xl p-6 flex items-center justify-center h-40">
        <Spinner size="lg" className="border-white/20 border-t-white" />
      </div>
    )
  }

  return (
    <div className="bg-brand-900 rounded-2xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faWallet} className="w-4 h-4 text-brand-300" />
          <span className="text-sm text-brand-300 font-medium">Total Balance</span>
        </div>
        <button
          onClick={handleRefresh}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
        >
          <FontAwesomeIcon icon={faArrowRotateRight} className="w-3.5 h-3.5 text-brand-300" />
        </button>
      </div>

      <p className="text-4xl font-bold tracking-tight mb-3">
        {formatCurrency(wallet?.balance ?? 0)}
      </p>

      <div className="flex items-center gap-2">
        <span className="text-sm text-brand-300">{wallet?.currency ?? 'NPR'}</span>
        <Badge variant={wallet?.status === 'ACTIVE' ? 'success' : 'danger'}>
          {wallet?.status ?? 'ACTIVE'}
        </Badge>
      </div>
    </div>
  )
}