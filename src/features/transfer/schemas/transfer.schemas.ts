import { z } from 'zod'

export const transferSchema = z.object({
  receiverPhone: z
    .string()
    .regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
  amount: z
    .number({ message: 'Amount must be a number' })
    .min(10, 'Minimum transfer amount is NPR 10')
    .max(25000, 'Maximum transfer amount is NPR 25,000'),
  pin: z.string().min(1, 'PIN is required'),
  idempotencyKey: z.string().uuid(),
  note: z.string().optional(),
})

export type TransferInput = z.infer<typeof transferSchema>