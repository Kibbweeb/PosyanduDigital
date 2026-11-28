import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { toISODate, todayISO } from '../../utils/formatDate'

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

export default function ScheduleCalendar({ items }) {
  const [month, setMonth] = useState(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })

  const counts = useMemo(() => {
    const map = {}
    items.forEach((i) => { map[i.date] = (map[i.date] || 0) + 1 })
    return map
  }, [items])

  const year = month.getFullYear()
  const m = month.getMonth()
  const offset = (new Date(year, m, 1).getDay() + 6) % 7 // minggu dimulai Senin
  const total = new Date(year, m + 1, 0).getDate()
  const today = todayISO()

  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: total }, (_, i) => toISODate(new Date(year, m, i + 1))),
  ]

  const shift = (n) => setMonth(new Date(year, m + n, 1))

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button onClick={() => shift(-1)} aria-label="Bulan sebelumnya" className="rounded-lg p-1.5 text-text-muted hover:bg-background">
          <ChevronLeft size={18} />
        </button>
        <p className="text-sm font-semibold text-text">
          {month.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
        </p>
        <button onClick={() => shift(1)} aria-label="Bulan berikutnya" className="rounded-lg p-1.5 text-text-muted hover:bg-background">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-text-muted">
        {DAYS.map((d) => <div key={d} className="py-1">{d}</div>)}

        {cells.map((iso, i) => {
          if (!iso) return <div key={`b${i}`} />
          const has = counts[iso]
          const isToday = iso === today
          return (
            <div
              key={iso}
              title={has ? `${has} jadwal imunisasi` : undefined}
              className={`flex aspect-square items-center justify-center rounded-lg text-sm ${
                has
                  ? 'bg-info font-semibold text-white'
                  : isToday
                  ? 'border border-primary text-primary'
                  : 'text-text'
              }`}
            >
              {Number(iso.slice(8))}
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-info" /> Ada jadwal</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded border border-primary" /> Hari ini</span>
      </div>
    </div>
  )
}