import { useState } from 'react'
import { CheckCircle2, AlertCircle, ShieldAlert } from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import ProfileForm from '../../components/account/ProfileForm'
import ChangePasswordForm from '../../components/account/ChangePasswordForm'
import { useAuth } from '../../hooks/useAuth'
import { updateProfileRequest, changePasswordRequest } from '../../services/authService'

const ROLE = {
  user: { label: 'Warga', variant: 'success' },
  puskesmas: { label: 'Petugas Puskesmas', variant: 'info' },
  admin: { label: 'Admin', variant: 'milestone' },
}

function Notice({ type, children }) {
  if (!children) return null
  const ok = type === 'success'
  const Icon = ok ? CheckCircle2 : AlertCircle
  return (
    <div
      role={ok ? 'status' : 'alert'}
      className={`mb-4 flex items-start gap-2 rounded-lg border p-3 text-sm ${
        ok ? 'border-success/30 bg-success/10 text-primary' : 'border-danger/30 bg-danger/10 text-danger'
      }`}
    >
      <Icon size={18} className="mt-0.5 shrink-0" /> {children}
    </div>
  )
}

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' })
  const [pwMsg, setPwMsg] = useState({ type: '', text: '' })

  const saveProfile = async (data) => {
    setProfileMsg({ type: '', text: '' })
    try {
      const updated = await updateProfileRequest(user.id, data)
      updateUser(updated)
      setProfileMsg({ type: 'success', text: 'Profil berhasil diperbarui.' })
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.response?.data?.message || err.message || 'Gagal menyimpan profil.' })
    }
  }

  const savePassword = async (data) => {
    setPwMsg({ type: '', text: '' })
    try {
      await changePasswordRequest(user.id, data)
      updateUser({ mustChangePassword: false })
      setPwMsg({ type: 'success', text: 'Kata sandi berhasil diganti.' })
      return true
    } catch (err) {
      setPwMsg({ type: 'error', text: err.response?.data?.message || err.message || 'Gagal mengganti kata sandi.' })
      return false
    }
  }

  const role = ROLE[user.role]

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
          {user.name?.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold text-text">{user.name}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Badge variant={role?.variant}>{role?.label}</Badge>
            <span className="truncate text-sm text-text-muted">{user.email}</span>
          </div>
        </div>
      </div>

      {user.mustChangePassword && (
        <div className="flex items-start gap-3 rounded-2xl border border-warning/40 bg-warning/5 p-4">
          <ShieldAlert size={22} className="mt-0.5 shrink-0 text-warning" />
          <div>
            <p className="text-sm font-semibold text-text">Ganti kata sandi sementara Anda</p>
            <p className="text-sm text-text-muted">
              Anda masuk dengan kata sandi sementara dari admin. Buat kata sandi baru di bawah untuk melanjutkan.
            </p>
          </div>
        </div>
      )}

      <Card title="Ganti Kata Sandi" subtitle="Gunakan kombinasi huruf besar, kecil, angka, dan simbol.">
        <Notice type={pwMsg.type}>{pwMsg.text}</Notice>
        <ChangePasswordForm onSubmit={savePassword} />
      </Card>

      <Card title="Data Diri">
        <Notice type={profileMsg.type}>{profileMsg.text}</Notice>
        <ProfileForm user={user} onSubmit={saveProfile} />
      </Card>
    </div>
  )
}