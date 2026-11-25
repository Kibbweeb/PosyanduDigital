import { Loader2 } from 'lucide-react'

export function Spinner({ size = 24, className = '' }) {
  return <Loader2 size={size} className={`animate-spin text-primary ${className}`} />
}

export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-border ${className}`} />
}

export default function Loading({ fullPage = false, text = 'Memuat...' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-text-muted ${
        fullPage ? 'min-h-screen' : 'py-10'
      }`}
    >
      <Spinner size={28} />
      <p className="text-sm">{text}</p>
    </div>
  )
}