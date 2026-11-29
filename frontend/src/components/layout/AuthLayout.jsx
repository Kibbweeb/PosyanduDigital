import { Link } from 'react-router-dom'
import { HeartPulse, ArrowLeft, CheckCircle2 } from 'lucide-react'

const defaultPoints = [
  'Catat pertumbuhan dan deteksi stunting',
  'Pantau milestone sesuai usia anak',
  'Terima jadwal imunisasi dari puskesmas',
]

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  topAction, // jika diisi, menggantikan tautan "Kembali ke beranda"
  panelTitle = 'Tumbuh kembang anak terpantau, bersama puskesmas setempat.',
  points = defaultPoints,
  header, // elemen di atas judul (mis. indikator langkah)
}) {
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
          <h2 className="text-3xl font-bold leading-tight">{panelTitle}</h2>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-white/90">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-white/70">&copy; {new Date().getFullYear()} Cegah Stunting</p>
      </div>

      {/* Form */}
      <div className="flex flex-col px-4 py-6 sm:px-8">
        {topAction ?? (
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-1 text-sm text-text-muted hover:text-primary"
          >
            <ArrowLeft size={16} /> Kembali ke beranda
          </Link>
        )}

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">
            <div className="mb-6 flex items-center gap-2 lg:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <HeartPulse size={20} />
              </span>
              <span className="font-bold text-primary">Cegah Stunting</span>
            </div>

            {header && <div className="mb-6">{header}</div>}

            <h1 className="text-2xl font-bold text-text">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-text-muted">{subtitle}</p>}

            <div className="mt-6">{children}</div>

            {footer && <div className="mt-6 text-center text-sm text-text-muted">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}