import { useMutation, useQueryClient } from '@tanstack/react-query'
import { transferService } from '../services/transfer.service'
import { queryKeys } from '@/shared/lib/queryKeys'
import { useToast } from '@/shared/hooks/useToast'
import type { TransferRequest } from '../types/transfer.types'

export function useTransfer() {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: (data: TransferRequest) => transferService.createTransfer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.wallet.me() })
      queryClient.invalidateQueries({ queryKey: queryKeys.transfer.list(0) })
      queryClient.invalidateQueries({ queryKey: queryKeys.ledger.list(0) })
    },
    onError: (err: Error & { status?: number }) => {
      if (err.status === 400 && err.message.includes('own wallet')) {
        toast.error('Cannot transfer to your own wallet')
      } else if (err.status === 423) {
        toast.error('Account locked — contact support')
      } else if (err.status === 429) {
        toast.error('Too many transfers — please wait a minute')
      } else {
        toast.error(err.message || 'Transfer failed — please try again')
      }
    },
  })
}