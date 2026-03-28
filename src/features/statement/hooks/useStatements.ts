import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/lib/queryKeys'
import { statementService } from '../services/statement.service'

export function useStatements() {
  return useQuery({
    queryKey: queryKeys.statement.list(),
    queryFn: () => statementService.getMyStatements(),
  })
}