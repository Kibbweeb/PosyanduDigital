import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, TrendingUp } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-primary-light/60 to-background">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-24 grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border px-3 py-1 text-xs font-medium text-primary">
            <ShieldCheck size={14} />
            Terhubung langsung dengan puskesmas setempat
          </span>

          <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight text-text">
            Pantau tumbuh kembang anak, <span className="text-primary">cegah stunting</span> sejak dini
          </h1>

          <p className="mt-4 text-text-muted md:text-lg">
            Catat pertumbuhan anak, pantau milestone, dan dapatkan jadwal imunisasi
            dari puskesmas di wilayah Anda, semua dalam satu tempat.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary-hover transition"
            >
              Daftar Sekarang <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-6 py-3 font-medium text-text hover:bg-background transition"
            >
              Sudah punya akun? Masuk
            </Link>
          </div>
        </div>

        {/* Kartu ilustrasi (data contoh) */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="rounded-3xl bg-surface border border-border shadow-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-text-muted">Contoh tampilan</p>
                <p className="font-semibold text-text">Andi, 18 bulan</p>
              </div>
              <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-medium text-primary">
                Normal
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs text-text-muted">Tinggi badan</p>
                <p className="text-xl font-bold text-text">80,5 <span className="text-sm font-normal">cm</span></p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs text-text-muted">Berat badan</p>
                <p className="text-xl font-bold text-text">10,2 <span className="text-sm font-normal">kg</span></p>
              </div>
            </div>

            <div className="rounded-xl bg-milestone/5 border-l-4 border-milestone p-3">
              <p className="text-xs text-text-muted">Milestone berikutnya</p>
              <p className="text-sm font-medium text-milestone">Berjalan mandiri</p>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2 rounded-xl bg-surface border border-border shadow-md px-3 py-2">
            <TrendingUp size={18} className="text-primary" />
            <span className="text-xs font-medium text-text">Pertumbuhan terpantau</span>
          </div>
        </div>
      </div>
    </section>
  )
}