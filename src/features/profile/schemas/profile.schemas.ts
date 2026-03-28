import { z } from 'zod'

export const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
})

export const setPinSchema = z
  .object({
    pin: z
      .string()
      .min(4, 'PIN must be at least 4 digits')
      .max(6, 'PIN must be at most 6 digits')
      .regex(/^\d+$/, 'PIN must contain digits only'),
    confirmPin: z.string(),
  })
  .refine((data) => data.pin === data.confirmPin, {
    message: 'PINs do not match',
    path: ['confirmPin'],
  })

export const kycSchema = z.object({
  docType: z.enum(
    ['CITIZENSHIP', 'PASSPORT', 'DRIVING_LICENSE', 'NATIONAL_ID'],
    { message: 'Please select a document type' }
  ),
  docNumber: z.string().min(1, 'Document number is required'),
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
export type SetPinInput = z.infer<typeof setPinSchema>
export type KycInput = z.infer<typeof kycSchema>