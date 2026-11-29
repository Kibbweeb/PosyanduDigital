import { Check } from 'lucide-react'

export default function StepIndicator({ steps, current }) {
  return (
    <ol className="flex items-center justify-center gap-2" aria-label="Langkah pendaftaran">
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              aria-current={active ? 'step' : undefined}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                done
                  ? 'bg-primary text-white'
                  : active
                  ? 'border-2 border-primary bg-surface text-primary'
                  : 'border-2 border-border bg-surface text-text-muted'
              }`}
            >
              {done ? <Check size={14} strokeWidth={3} /> : i + 1}
            </span>
            <span className={`hidden text-xs sm:block ${active ? 'font-medium text-text' : 'text-text-muted'}`}>
              {label}
            </span>
            {i < steps.length - 1 && (
              <span className={`h-0.5 w-6 sm:w-10 ${done ? 'bg-primary' : 'bg-border'}`} />
            )}
          </li>
        )
      })}
    </ol>
  )
}