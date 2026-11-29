import { Users, Building2, ShieldCheck } from 'lucide-react'

const rows = [
  { key: 'user', label: 'Orang tua / warga', icon: Users, tone: 'bg-primary-light text-primary' },
  { key: 'puskesmas', label: 'Petugas puskesmas', icon: Building2, tone: 'bg-info/10 text-info' },
  { key: 'admin', label: 'Admin', icon: ShieldCheck, tone: 'bg-milestone/10 text-milestone' },
]

export default function RoleDistribution({ counts, total }) {
  return (
    <ul className="space-y-3">
      {rows.map(({ key, label, icon: Icon, tone }) => {
        const value = counts[key] || 0
        const percent = total ? Math.round((value / total) * 100) : 0
        return (
          <li key={key} className="flex items-center gap-3">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
              <Icon size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between text-sm">
                <span className="text-text">{label}</span>
                <span className="font-medium text-text">{value}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}