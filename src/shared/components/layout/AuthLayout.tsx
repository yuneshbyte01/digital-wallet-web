import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-brand-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand-900">Hamro Paisa</h1>
          <p className="text-brand-600 text-sm mt-1">Digital Wallet & Money Transfer</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-brand-100 p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}