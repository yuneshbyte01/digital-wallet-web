import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { walletService } from '../services/wallet.service'

export function useLedgerEntries(page: number = 0) {
  return useQuery({
    queryKey: queryKeys.ledger.list(page),
    queryFn: () => walletService.getLedgerEntries(page),
  })
}