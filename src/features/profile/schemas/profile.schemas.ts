import { z } from 'zod'

export const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be exactly 10 digits'),
})

export const setPinSchema = z
  .object({
    pin: z.string().regex(/^\d{4,6}$/, 'PIN must be 4–6 digits'),
    confirmPin: z.string(),
  })
  .refine((data) => data.pin === data.confirmPin, {
    message: 'PINs do not match',
    path: ['confirmPin'],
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

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
export type SetPinInput        = z.infer<typeof setPinSchema>
export type KycInput           = z.infer<typeof kycSchema>