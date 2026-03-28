import { z } from 'zod'

export const depositSchema = z.object({
  amount: z
    .number({ message: 'Amount must be a number' })
    .min(10, 'Minimum deposit amount is NPR 10'),
  idempotencyKey: z.string().uuid(),
})

export type DepositInput = z.infer<typeof depositSchema>