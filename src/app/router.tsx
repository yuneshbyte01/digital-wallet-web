import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/shared/components/guards/ProtectedRoute'
import { RoleGuard } from '@/shared/components/guards/RoleGuard'
import { AppLayout } from '@/shared/components/layout/AppLayout'
import { AuthLayout } from '@/shared/components/layout/AuthLayout'
import { ROLES } from '@/shared/constants/app.constants'

import LoginPage from '@/features/auth/pages/LoginPage'
import RegisterPage from '@/features/auth/pages/RegisterPage'
import DashboardPage from '@/features/wallet/pages/DashboardPage'
import WalletPage from '@/features/wallet/pages/WalletPage'
import TransferPage from '@/features/transfer/pages/TransferPage'
import TransferDetailPage from '@/features/transfer/pages/TransferDetailPage'
import StatementPage from '@/features/statement/pages/StatementPage'
import ProfilePage from '@/features/profile/pages/ProfilePage'
import AdminUsersPage from '@/features/admin/pages/AdminUsersPage'
import AdminWalletsPage from '@/features/admin/pages/AdminWalletsPage'
import AdminTransfersPage from '@/features/admin/pages/AdminTransfersPage'
import AuditLogsPage from '@/features/admin/pages/AuditLogsPage'
import FlaggedAccountsPage from '@/features/admin/pages/FlaggedAccountsPage'
import NotFoundPage from '@/shared/components/NotFoundPage'

export const router = createBrowserRouter([
  // ── Public routes ────────────────────────────────────────────────────────
  {
    element: <AuthLayout />,
    children: [
      { path: '/login',    element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },

  // ── Authenticated routes ─────────────────────────────────────────────────
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard',      element: <DashboardPage /> },
          { path: '/wallet',         element: <WalletPage /> },
          { path: '/transfers',      element: <TransferPage /> },
          { path: '/transfers/:id',  element: <TransferDetailPage /> },
          { path: '/statements',     element: <StatementPage /> },
          { path: '/profile',        element: <ProfilePage /> },

          // ── Admin ──────────────────────────────────────────────────────
          {
            element: <RoleGuard allowedRoles={[ROLES.ADMIN]} />,
            children: [
              { path: '/admin/users',     element: <AdminUsersPage /> },
              { path: '/admin/wallets',   element: <AdminWalletsPage /> },
              { path: '/admin/transfers', element: <AdminTransfersPage /> },
            ],
          },

          // ── Compliance ─────────────────────────────────────────────────
          {
            element: <RoleGuard allowedRoles={[ROLES.COMPLIANCE_OFFICER]} />,
            children: [
              { path: '/compliance/audit-logs', element: <AuditLogsPage /> },
              { path: '/compliance/flagged',    element: <FlaggedAccountsPage /> },
            ],
          },
        ],
      },
    ],
  },

  // ── Redirects & catch-all ────────────────────────────────────────────────
  { path: '/',  element: <Navigate to="/dashboard" replace /> },
  { path: '*',  element: <NotFoundPage /> },
])