import { NavLink, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faGaugeHigh,
  faWallet,
  faPaperPlane,
  faFileArrowDown,
  faUser,
  faScaleBalanced,
  faFlag,
  faArrowRightFromBracket,
  faUsers,
  faClockRotateLeft,
  faIdCard,
} from '@fortawesome/free-solid-svg-icons'
import { useAuthStore } from '@/features/auth/store/auth.store'
import { ROLES } from '@/shared/constants/app.constants'
import { cn } from '@/shared/lib/utils'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand-50 text-brand-700'
      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
  )

const sectionLabel = (text: string) => (
  <div className="pt-3 pb-1 px-3">
    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{text}</p>
  </div>
)

export function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const isAdmin = user?.role === ROLES.ADMIN
  const isCompliance = user?.role === ROLES.COMPLIANCE_OFFICER
  const isUser = user?.role === ROLES.USER

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-slate-100 flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <h1 className="text-lg font-bold text-brand-900">Hamro Paisa</h1>
        <p className="text-xs text-slate-400 mt-0.5">Digital Wallet</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">

        {/* Regular user navigation */}
        {isUser && (
          <>
            <NavLink to="/dashboard" className={navLinkClass}>
              <FontAwesomeIcon icon={faGaugeHigh} className="w-4 h-4" />
              Dashboard
            </NavLink>
            <NavLink to="/wallet" className={navLinkClass}>
              <FontAwesomeIcon icon={faWallet} className="w-4 h-4" />
              Wallet
            </NavLink>
            <NavLink to="/transfers" className={navLinkClass}>
              <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
              Transfer
            </NavLink>
            <NavLink to="/statements" className={navLinkClass}>
              <FontAwesomeIcon icon={faFileArrowDown} className="w-4 h-4" />
              Statements
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
              Profile
            </NavLink>
          </>
        )}

        {/* Admin navigation */}
        {isAdmin && (
          <>
            {sectionLabel('Admin')}
            <NavLink to="/admin/users" className={navLinkClass}>
              <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
              Users
            </NavLink>
            <NavLink to="/admin/wallets" className={navLinkClass}>
              <FontAwesomeIcon icon={faWallet} className="w-4 h-4" />
              Wallets
            </NavLink>
            <NavLink to="/admin/transfers" className={navLinkClass}>
              <FontAwesomeIcon icon={faClockRotateLeft} className="w-4 h-4" />
              Transfers
            </NavLink>
            <NavLink to="/admin/kyc" className={navLinkClass}>
              <FontAwesomeIcon icon={faIdCard} className="w-4 h-4" />
              KYC Reviews
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
              Profile
            </NavLink>
          </>
        )}

        {/* Compliance navigation */}
        {isCompliance && (
          <>
            {sectionLabel('Compliance')}
            <NavLink to="/compliance/audit-logs" className={navLinkClass}>
              <FontAwesomeIcon icon={faScaleBalanced} className="w-4 h-4" />
              Audit Logs
            </NavLink>
            <NavLink to="/compliance/flagged" className={navLinkClass}>
              <FontAwesomeIcon icon={faFlag} className="w-4 h-4" />
              Flagged Accounts
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
              Profile
            </NavLink>
          </>
        )}

      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4 border-t border-slate-100">
        <div className="px-3 py-2 mb-1">
          <p className="text-sm font-medium text-slate-700 truncate">{user?.fullName}</p>
          <p className="text-xs text-slate-400 truncate">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
        >
          <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  )
}