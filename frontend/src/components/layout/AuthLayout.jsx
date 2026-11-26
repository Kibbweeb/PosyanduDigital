import { Link } from 'react-router-dom'
import { HeartPulse,  CheckCircle2 } from 'lucide-react'

const points = [
  'Catat pertumbuhan dan deteksi stunting',
  'Pantau milestone sesuai usia anak',
  'Terima jadwal imunisasi dari puskesmas',
]

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Panel kiri (desktop) */}
      <div className="hidden lg:flex flex-col justify-between bg-primary p-12 text-white">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <HeartPulse size={22} />
          </span>
          <span className="text-lg font-bold">Cegah Stunting</span>
        </Link>

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Tumbuh kembang anak terpantau, bersama puskesmas setempat.
          </h2>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-4 text-white/90">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-white/70">&copy; {new Date().getFullYear()} Cegah Stunting</p>
      </div>

      {/* Form */}
      <div className="flex flex-col  py-6 px-8">
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-6 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <HeartPulse size={20} />
              </span>
              <span className="font-bold text-primary">Cegah Stunting</span>
            </div>

            <h1 className="text-lg font-bold text-text lg:text-2xl">{title}</h1>
            <p className="mt-1 text-xs text-text-muted lg:text-sm">{subtitle}</p>

            <div className="mt-6">{children}</div>

            {footer && <div className="mt-6 text-center text-sm text-text-muted">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}