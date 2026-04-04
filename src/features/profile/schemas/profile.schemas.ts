import { z } from 'zod'

export const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be exactly 10 digits'),
})

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Must contain at least one number'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'New password must be different from current password',
    path: ['newPassword'],
  })

export const changePinSchema = z
  .object({
    currentPin: z.string().min(1, 'Current PIN is required'),
    newPin:     z.string().regex(/^\d{4,6}$/, 'PIN must be 4–6 digits'),
    confirmPin: z.string(),
  })
  .refine((data) => data.newPin === data.confirmPin, {
    message: 'PINs do not match',
    path: ['confirmPin'],
  })
  .refine((data) => data.currentPin !== data.newPin, {
    message: 'New PIN must be different from current PIN',
    path: ['newPin'],
  })

export const kycSchema = z
  .object({
    dateOfBirth:         z.string().min(1, 'Date of birth is required'),
    address:             z.string().min(1, 'Address is required'),
    fatherName:          z.string().min(1, "Father's name is required"),
    motherName:          z.string().min(1, "Mother's name is required"),
    grandfatherName:     z.string().min(1, "Grandfather's name is required"),
    maritalStatus:       z.enum(['SINGLE', 'MARRIED'], {
                           error: 'Please select marital status',
                         }),
    spouseName:          z.string().optional(),
    spousePhone:         z.string().optional(),
    documentType:        z.enum(
                           ['CITIZENSHIP', 'PASSPORT', 'DRIVING_LICENSE', 'NATIONAL_ID'],
                           { error: 'Please select document type' }
                         ),
    documentId:          z.string().min(1, 'Document ID is required'),
    documentIssueDate:   z.string().min(1, 'Issue date is required'),
    documentIssuedPlace: z.string().min(1, 'Issued place is required'),
  })
  .refine(
    (data) => data.maritalStatus !== 'MARRIED' || !!data.spouseName,
    { message: 'Spouse name is required when married', path: ['spouseName'] }
  )

export type UpdateProfileInput  = z.infer<typeof updateProfileSchema>
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
export type ChangePinInput      = z.infer<typeof changePinSchema>
export type KycInput            = z.infer<typeof kycSchema>