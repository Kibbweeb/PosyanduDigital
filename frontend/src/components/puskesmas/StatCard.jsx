const tones = {
  primary: 'bg-primary-light text-primary',
  info: 'bg-info/10 text-info',
  warning: 'bg-warning/15 text-amber-800',
  danger: 'bg-danger/10 text-danger',
}

export default function StatCard({ icon: Icon, label, value, hint, tone = 'primary' }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon size={20} />
      </span>
      <p className="mt-3 text-2xl font-bold text-text">{value}</p>
      <p className="text-sm font-medium text-text">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-text-muted">{hint}</p>}
    </div>
  )
}