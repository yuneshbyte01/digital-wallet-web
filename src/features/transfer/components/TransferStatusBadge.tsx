import { Badge } from '@/shared/components/ui/Badge'
import type { TransferResponse } from '../types/transfer.types'

const variantMap: Record<
  TransferResponse['status'],
  'success' | 'info' | 'danger' | 'warning'
> = {
  COMPLETED: 'success',
  PENDING:   'info',
  FAILED:    'danger',
  REVERSED:  'warning',
}

interface TransferStatusBadgeProps {
  status: TransferResponse['status']
}

export function TransferStatusBadge({ status }: TransferStatusBadgeProps) {
  return <Badge variant={variantMap[status]}>{status}</Badge>
}