export const ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
  COMPLIANCE_OFFICER: 'COMPLIANCE_OFFICER',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100

export const TOKEN_KEY = 'hamro-paisa-auth'