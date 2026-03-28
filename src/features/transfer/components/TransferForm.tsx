import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faMoneyBill, faLock, faNoteSticky, faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { transferSchema, type TransferInput } from '../schemas/transfer.schemas'
import { useTransfer } from '../hooks/useTransfer'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'
import { formatCurrency } from '@/shared/lib/utils'
import type { TransferResponse } from '../types/transfer.types'

export function TransferForm() {
  const transfer = useTransfer()
  const [successData, setSuccessData] = useState<TransferResponse | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    setError,
    formState: { errors },
  } = useForm<TransferInput>({
    resolver: zodResolver(transferSchema),
  })

  // Generate idempotency key on mount
  useEffect(() => {
    setValue('idempotencyKey', crypto.randomUUID())
  }, [setValue])

  const onSubmit = (data: TransferInput) => {
    transfer.mutate(
      {
        receiverPhone: data.receiverPhone,
        amount: data.amount,
        pin: data.pin,
        idempotencyKey: data.idempotencyKey,
        note: data.note,
      },
      {
        onSuccess: (res) => {
          setSuccessData(res)
          reset()
          setValue('idempotencyKey', crypto.randomUUID())
        },
        onError: (err: Error & { status?: number; errors?: { field: string; message: string }[] }) => {
          if (err.errors) {
            err.errors.forEach((e) => {
              setError(e.field as keyof TransferInput, { message: e.message })
            })
          }
        },
      }
    )
  }

  // Success state
  if (successData) {
    return (
      <div className="text-center py-6 space-y-4">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto">
          <FontAwesomeIcon icon={faCircleCheck} className="w-8 h-8 text-green-500" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Transfer successful</h3>
          <p className="text-slate-500 text-sm mt-1">
            {formatCurrency(successData.amount)} has been sent
          </p>
        </div>
        <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Amount</span>
            <span className="font-medium">{formatCurrency(successData.amount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Status</span>
            <span className="font-medium text-green-600">{successData.status}</span>
          </div>
          {successData.note && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Note</span>
              <span className="font-medium">{successData.note}</span>
            </div>
          )}
        </div>
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => setSuccessData(null)}
        >
          Make another transfer
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Receiver phone"
        type="tel"
        placeholder="98XXXXXXXX"
        leftIcon={faPhone}
        error={errors.receiverPhone?.message}
        {...register('receiverPhone')}
      />

      <Input
        label="Amount (NPR)"
        type="number"
        placeholder="500"
        leftIcon={faMoneyBill}
        error={errors.amount?.message}
        {...register('amount', { valueAsNumber: true })}
      />

      <Input
        label="Transaction PIN"
        type="password"
        placeholder="••••"
        leftIcon={faLock}
        error={errors.pin?.message}
        {...register('pin')}
      />

      <Input
        label="Note (optional)"
        type="text"
        placeholder="Dinner, rent, etc."
        leftIcon={faNoteSticky}
        error={errors.note?.message}
        {...register('note')}
      />

      <input type="hidden" {...register('idempotencyKey')} />

      <Button
        type="submit"
        className="w-full"
        isLoading={transfer.isPending}
      >
        Send money
      </Button>
    </form>
  )
}