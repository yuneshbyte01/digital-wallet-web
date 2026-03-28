import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { walletService } from '../services/wallet.service'

export function useWallet() {
  return useQuery({
    queryKey: queryKeys.wallet.me(),
    queryFn: () => walletService.getMyWallet(),
  })
}