import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { transferService } from '../services/transfer.service'

export function useTransferDetail(id: string) {
  return useQuery({
    queryKey: queryKeys.transfer.detail(id),
    queryFn: () => transferService.getTransferById(id),
    enabled: !!id,
  })
}