import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { depositSchema, type DepositInput } from '../schemas/wallet.schemas'
import { useDeposit } from '../hooks/useDeposit'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

interface DepositModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DepositModal({ isOpen, onClose }: DepositModalProps) {
  const deposit = useDeposit()

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<DepositInput>({
    resolver: zodResolver(depositSchema),
  })

  useEffect(() => {
    if (isOpen) {
      setValue('idempotencyKey', crypto.randomUUID())
    }
  }, [isOpen, setValue])

  const onSubmit = (data: DepositInput) => {
    deposit.mutate(
      { amount: data.amount, idempotencyKey: data.idempotencyKey },
      {
        onSuccess: () => {
          reset()
          onClose()
        },
      }
    )
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Deposit funds">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Amount (NPR)"
          type="number"
          placeholder="500"
          error={errors.amount?.message}
          {...register('amount', { valueAsNumber: true })}
        />

        <input type="hidden" {...register('idempotencyKey')} />

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            className="flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1"
            isLoading={deposit.isPending}
          >
            Deposit
          </Button>
        </div>
      </form>
    </Modal>
  )
}