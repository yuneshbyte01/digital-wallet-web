import { useAuthStore } from '@/features/auth/store/auth.store'
import { cn } from '@/shared/lib/utils'

const roleBadgeClass: Record<string, string> = {
  ADMIN: 'bg-purple-50 text-purple-700',
  COMPLIANCE_OFFICER: 'bg-amber-50 text-amber-700',
  USER: 'bg-brand-50 text-brand-700',
}

interface TopbarProps {
  title: string
}

export function Topbar({ title }: TopbarProps) {
  const user = useAuthStore((state) => state.user)

  return (
    <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-6">
      <h2 className="text-base font-semibold text-slate-800">{title}</h2>
      {user && (
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'text-xs font-medium px-2.5 py-1 rounded-full',
              roleBadgeClass[user.role] ?? roleBadgeClass.USER
            )}
          >
            {user.role.replace('_', ' ')}
          </span>
          <span className="text-sm text-slate-600">{user.fullName}</span>
        </div>
      )}
    </header>
  )
}