export const queryKeys = {
  wallet: {
    me: () => ['wallet', 'me'] as const,
  },
  ledger: {
    list: (page: number) => ['ledger', 'list', page] as const,
  },
  transfer: {
    list: (page: number) => ['transfer', 'list', page] as const,
    detail: (id: string) => ['transfer', 'detail', id] as const,
  },
  statement: {
    list: () => ['statement', 'list'] as const,
  },
  user: {
    me: () => ['user', 'me'] as const,
  },
  admin: {
    users: (page: number) => ['admin', 'users', page] as const,
    auditLogs: (page: number) => ['admin', 'audit', page] as const,
    flagged: () => ['admin', 'flagged'] as const,
  },
}