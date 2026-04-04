import { z } from 'zod'

const TRUSTED_DOMAINS = [
  'gmail.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
  'protonmail.com',
  'proton.me',
  'yahoo.com',
  'yahoo.co.uk',
  'example.com',
]

const trustedEmail = z
  .string()
  .email('Invalid email address')
  .refine(
    (email) => TRUSTED_DOMAINS.some((domain) => email.toLowerCase().endsWith(`@${domain}`)),
    'Only Gmail, Outlook, iCloud, ProtonMail, and Yahoo emails are accepted'
  )

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: trustedEmail,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
  phone: z.string().regex(/^\d{10}$/, 'Must be exactly 10 digits — no +977 prefix'),
  pin: z.string().regex(/^\d{4}$/, 'PIN must be exactly 4 digits'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER'], {
    error: 'Please select a gender',
  }),
})

export const loginSchema = z
  .object({
    identifier: z.string().min(1, 'Email or phone is required'),
    password: z.string().optional(),
    pin: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const isPhone = /^\d{10}$/.test(data.identifier)
    if (isPhone ? !data.pin : !data.password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: isPhone
          ? 'PIN is required for phone login'
          : 'Password is required for email login',
        path: [isPhone ? 'pin' : 'password'],
      })
    }
  })

export const forgotPasswordSchema = z.object({
  email: trustedEmail,
})

export const resetPasswordSchema = z
  .object({
    email: trustedEmail,
    otp: z
      .string()
      .length(6, 'OTP must be exactly 6 digits')
      .regex(/^\d{6}$/, 'OTP must be digits only'),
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

export const forgotPinSchema = z.object({
  phone: z.string().regex(/^\d{10}$/, 'Must be exactly 10 digits — no +977 prefix'),
})

export const resetPinSchema = z
  .object({
    phone: z.string().regex(/^\d{10}$/, 'Must be exactly 10 digits'),
    otp: z
      .string()
      .length(6, 'OTP must be exactly 6 digits')
      .regex(/^\d{6}$/, 'OTP must be digits only'),
    newPin: z.string().regex(/^\d{4}$/, 'PIN must be exactly 4 digits'),
    confirmPin: z.string(),
  })
  .refine((data) => data.newPin === data.confirmPin, {
    message: 'PINs do not match',
    path: ['confirmPin'],
  })

export type RegisterInput       = z.infer<typeof registerSchema>
export type LoginInput          = z.infer<typeof loginSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput  = z.infer<typeof resetPasswordSchema>
export type ForgotPinInput      = z.infer<typeof forgotPinSchema>
export type ResetPinInput       = z.infer<typeof resetPinSchema>