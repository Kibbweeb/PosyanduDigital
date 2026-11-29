import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { HeartPulse, ShieldCheck, Activity, Baby, CheckCircle2, Plus, ArrowRight, LogOut } from 'lucide-react'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import ChildForm from '../../components/child/ChildForm'
import StepIndicator from '../../components/child/StepIndicator'
import { useAuth } from '../../hooks/useAuth'
import { useChildren } from '../../hooks/useChildren'
import { calculateAgeMonths, formatAge } from '../../utils/calculateAge'
import { GENDER } from '../../utils/constants'

const STEPS = ['Selamat datang', 'Data anak', 'Selesai']

const benefits = [
  { icon: Activity, text: 'Deteksi risiko stunting dari tinggi badan dan usia' },
  { icon: Baby, text: 'Pantau milestone sesuai tahap perkembangan' },
  { icon: ShieldCheck, text: 'Terima jadwal imunisasi dari puskesmas' },
]

export default function ChildOnboarding() {
  const { user, logout } = useAuth()
  const { childList, addChild, loading } = useChildren()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [lastChild, setLastChild] = useState(null)
  const [error, setError] = useState('')

  if (loading) return <Loading fullPage />

  // Sudah punya anak dan bukan sedang di layar sukses -> langsung ke dashboard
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

  const goDashboard = () => navigate('/user', { replace: true })

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      {/* Panel kiri (desktop) */}
      <div className="hidden flex-col justify-between bg-primary p-12 text-white lg:flex">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <HeartPulse size={22} />
          </span>
          <span className="text-lg font-bold">Cegah Stunting</span>
        </div>

        <div>
          <h2 className="text-3xl font-bold leading-tight">
            Satu langkah lagi sebelum mulai memantau tumbuh kembang anak.
          </h2>
          <ul className="mt-6 space-y-4">
            {benefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-white/90">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Icon size={18} />
                </span>
                <span className="pt-1">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-white/70">&copy; {new Date().getFullYear()} Cegah Stunting</p>
      </div>

      {/* Konten */}
      <div className="flex flex-col px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 lg:invisible">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <HeartPulse size={20} />
            </span>
            <span className="font-bold text-primary">Cegah Stunting</span>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-danger"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md space-y-6">
            <StepIndicator steps={STEPS} current={step} />

            {/* Langkah 1: sambutan */}
            {step === 0 && (
              <div className="space-y-5 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary">
                  <Baby size={32} />
                </span>
                <div>
                  <h1 className="text-2xl font-bold text-text">Selamat datang, {user.name}!</h1>
                  <p className="mt-2 text-sm text-text-muted">
                    Sebelum mulai, daftarkan data anak Anda. Data ini dipakai untuk menghitung usia dan mendeteksi
                    risiko stunting. Hanya butuh sekitar satu menit.
                  </p>
                </div>

                <ul className="space-y-2 text-left lg:hidden">
                  {benefits.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3 text-sm text-text">
                      <Icon size={18} className="mt-0.5 shrink-0 text-primary" />
                      {text}
                    </li>
                  ))}
                </ul>

                <Button fullWidth size="lg" icon={ArrowRight} onClick={() => setStep(1)}>
                  Mulai
                </Button>
              </div>
            )}

            {/* Langkah 2: form */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center">
                  <h1 className="text-2xl font-bold text-text">Data Anak</h1>
                  <p className="mt-1 text-sm text-text-muted">
                    Isi sesuai Buku KIA bila tersedia.
                  </p>
                </div>

                {error && (
                  <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">
                    {error}
                  </div>
                )}

                <ChildForm onSubmit={handleSubmit} />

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
              <div className="space-y-5 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckCircle2 size={34} />
                </span>
                <div>
                  <h1 className="text-2xl font-bold text-text">Data anak tersimpan</h1>
                  <p className="mt-1 text-sm text-text-muted">Anda sudah bisa mulai memantau tumbuh kembangnya.</p>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-4 text-left">
                  <p className="text-xs text-text-muted">Anak terdaftar</p>
                  <p className="font-semibold text-text">{lastChild.name}</p>
                  <p className="text-sm text-text-muted">
                    {GENDER[lastChild.gender]} · {formatAge(calculateAgeMonths(lastChild.birthDate))}
                  </p>
                </div>

                {childList.length > 1 && (
                  <p className="text-xs text-text-muted">{childList.length} anak terdaftar di akun Anda.</p>
                )}

                <div className="space-y-2">
                  <Button fullWidth size="lg" icon={ArrowRight} onClick={goDashboard}>
                    Ke Beranda
                  </Button>
                  <Button fullWidth variant="outline" icon={Plus} onClick={() => setStep(1)}>
                    Tambah anak lain
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}