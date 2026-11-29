const LEVELS = [
  { label: 'Terlalu lemah', bar: 'bg-danger', text: 'text-danger' },
  { label: 'Lemah', bar: 'bg-danger', text: 'text-danger' },
  { label: 'Cukup', bar: 'bg-warning', text: 'text-amber-800' },
  { label: 'Kuat', bar: 'bg-success', text: 'text-primary' },
  { label: 'Sangat kuat', bar: 'bg-success', text: 'text-primary' },
]

export function scorePassword(pw = '') {
  let s = 0
  if (pw.length >= 8) s += 1
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s += 1
  if (/\d/.test(pw)) s += 1
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) s += 1
  return s
}

export default function PasswordStrength({ value }) {
  if (!value) return null
  const score = scorePassword(value)
  const level = LEVELS[score]

  return (
    <div className="mt-1" aria-live="polite">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= score ? level.bar : 'bg-border'}`} />
        ))}
      </div>
      <p className={`mt-1 text-xs ${level.text}`}>{level.label}</p>
    </div>
  )
}