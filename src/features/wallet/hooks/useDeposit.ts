import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { walletService } from '../services/wallet.service'
import { useToast } from '@/shared/hooks/useToast'
import type { DepositRequest } from '../types/wallet.types'

export function useDeposit() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: DepositRequest) => walletService.deposit(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.wallet.me() })
      queryClient.invalidateQueries({ queryKey: queryKeys.ledger.list(0) })
      toast.success('Deposit successful')
    },
    onError: () => {
      toast.error('Deposit failed — please try again')
    },
  })
}