import { Spinner } from '@/shared/components/ui/Spinner'
import { useProfile } from '../hooks/useProfile'
import { UpdateProfileForm } from '../components/UpdateProfileForm'
import { KycForm } from '../components/KycForm'
import { ChangePasswordForm } from '../components/ChangePasswordForm'
import { ChangePinForm } from '../components/ChangePinForm'

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!profile) return null

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Account information</h3>
        </div>
        <UpdateProfileForm profile={profile} />
      </div>

      <KycForm profile={profile} />

      <ChangePasswordForm />

      <ChangePinForm />
    </div>
  )
}