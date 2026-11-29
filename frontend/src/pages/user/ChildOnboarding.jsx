import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Baby, CheckCircle2, Plus, ArrowRight, LogOut } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import ChildForm from '../../components/child/ChildForm'
import StepIndicator from '../../components/child/StepIndicator'
import { useAuth } from '../../hooks/useAuth'
import { useChildren } from '../../hooks/useChildren'
import { calculateAgeMonths, formatAge } from '../../utils/calculateAge'
import { GENDER } from '../../utils/constants'

const STEPS = ['Selamat datang', 'Data anak', 'Selesai']

const PANEL_POINTS = [
  'Deteksi risiko stunting dari tinggi badan dan usia',
  'Pantau milestone sesuai tahap perkembangan',
  'Terima jadwal imunisasi dari puskesmas',
]

export default function ChildOnboarding() {
  const { user, logout } = useAuth()
  const { childList, addChild, loading } = useChildren()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [lastChild, setLastChild] = useState(null)
  const [error, setError] = useState('')

  if (loading) return <Loading fullPage />

  // Sudah punya anak dan bukan di layar sukses -> ke dashboard
  if (childList.length > 0 && step !== 2) return <Navigate to="/user" replace />

  const handleSubmit = async (data) => {
    setError('')
    try {
      const child = await addChild(data)
      setLastChild(child)
      setStep(2)
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan data anak, coba lagi.')
    }
  }

  const titles = [
    { title: `Selamat datang, ${user.name}!`, subtitle: 'Satu langkah lagi sebelum mulai memantau tumbuh kembang anak.' },
    { title: 'Data Anak', subtitle: 'Isi sesuai Buku KIA bila tersedia.' },
    { title: 'Data anak tersimpan', subtitle: 'Anda sudah bisa mulai memantau tumbuh kembangnya.' },
  ][step]

  return (
    <AuthLayout
      title={titles.title}
      subtitle={titles.subtitle}
      panelTitle="Satu langkah lagi sebelum mulai memantau tumbuh kembang anak."
      points={PANEL_POINTS}
      header={<StepIndicator steps={STEPS} current={step} />}
      topAction={
        <button
          onClick={logout}
          className="inline-flex w-fit items-center gap-1 text-sm text-text-muted hover:text-danger"
        >
          <LogOut size={16} /> Keluar
        </button>
      }
    >
      {/* Langkah 1: sambutan */}
      {step === 0 && (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <Baby size={22} />
            </span>
            <p className="text-sm text-text-muted">
              Data anak dipakai untuk menghitung usia dan mendeteksi risiko stunting. Hanya butuh sekitar satu menit.
            </p>
          </div>
          <Button fullWidth size="lg" icon={ArrowRight} onClick={() => setStep(1)}>
            Mulai
          </Button>
        </div>
      )}

      {/* Langkah 2: form */}
      {step === 1 && (
        <div className="space-y-4">
          {error && (
            <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
          )}

          <ChildForm bare onSubmit={handleSubmit} />

          {childList.length === 0 && (
            <button
              onClick={() => setStep(0)}
              className="block w-full text-center text-sm text-text-muted hover:text-primary"
            >
              Kembali
            </button>
          )}
        </div>
      )}

      {/* Langkah 3: sukses */}
      {step === 2 && lastChild && (
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-2xl border border-success/30 bg-success/5 p-4">
            <CheckCircle2 size={28} className="shrink-0 text-success" />
            <div className="min-w-0">
              <p className="font-semibold text-text">{lastChild.name}</p>
              <p className="text-sm text-text-muted">
                {GENDER[lastChild.gender]} · {formatAge(calculateAgeMonths(lastChild.birthDate))}
              </p>
            </div>
          </div>

          {childList.length > 1 && (
            <p className="text-center text-xs text-text-muted">{childList.length} anak terdaftar di akun Anda.</p>
          )}

          <div className="space-y-2">
            <Button fullWidth size="lg" icon={ArrowRight} onClick={() => navigate('/user', { replace: true })}>
              Ke Beranda
            </Button>
            <Button fullWidth variant="outline" icon={Plus} onClick={() => setStep(1)}>
              Tambah anak lain
            </Button>
          </div>
        </div>
      )}
    </AuthLayout>
  )
}