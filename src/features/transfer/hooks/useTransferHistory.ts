import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { transferService } from '../services/transfer.service'

export function useTransferHistory(page: number = 0) {
  return useQuery({
    queryKey: queryKeys.transfer.list(page),
    queryFn: () => transferService.getTransfers(page),
  })
}