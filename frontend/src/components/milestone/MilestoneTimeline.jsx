import MilestoneCard from './MilestoneCard'
import { getMilestoneState } from '../../utils/milestoneData'

function monthLabel(month) {
  if (month < 12) return `${month} bulan`
  const years = month / 12
  return Number.isInteger(years) ? `${years} tahun` : `${month} bulan`
}

export default function MilestoneTimeline({ items, ageMonths, achieved, onToggle, busyId }) {
  const groups = items.reduce((acc, m) => {
    ;(acc[m.month] ||= []).push(m)
    return acc
  }, {})

  const months = Object.keys(groups).map(Number).sort((a, b) => a - b)

  if (months.length === 0) {
    return <p className="py-8 text-center text-sm text-text-muted">Tidak ada milestone pada kategori ini.</p>
  }

  return (
    <ol className="relative ml-3 border-l-2 border-milestone/20 space-y-6">
      {months.map((month) => {
        const passed = month <= ageMonths
        return (
          <li key={month} className="pl-6 relative">
            <span
              className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 ${
                passed ? 'border-milestone bg-milestone' : 'border-milestone/40 bg-surface'
              }`}
            />
            <h3 className={`mb-2 text-sm font-semibold ${passed ? 'text-milestone' : 'text-text-muted'}`}>
              Usia {monthLabel(month)}
            </h3>
            <div className="space-y-2">
              {groups[month].map((m) => (
                <MilestoneCard
                  key={m.id}
                  milestone={m}
                  state={getMilestoneState(m, ageMonths, Boolean(achieved[m.id]))}
                  onToggle={onToggle}
                  busy={busyId === m.id}
                />
              ))}
            </div>
          </li>
        )
      })}
    </ol>
  )
}