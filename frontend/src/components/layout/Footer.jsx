import { HeartPulse } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <HeartPulse size={16} />
          </span>
          <span className="font-semibold text-primary">Cegah Stunting</span>
        </div>
        <p className="text-sm text-text-muted max-w-md">
          Platform pemantauan tumbuh kembang anak untuk warga di wilayah
          cakupan puskesmas.
        </p>
        <p className="text-xs text-text-muted">
          &copy; {new Date().getFullYear()} Cegah Stunting
        </p>
      </div>
    </footer>
  )
}