import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Syringe, MapPin, Clock } from 'lucide-react'
import { toISODate, todayISO, formatDate } from '../../utils/formatDate'

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

export default function ScheduleCalendar({ items = [] }) {
  const [month, setMonth] = useState(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const [selected, setSelected] = useState(null)

  // { 'YYYY-MM-DD': [jadwal, ...] }
  const byDate = useMemo(() => {
    const map = {}
    items.forEach((i) => {
      ;(map[i.date] ||= []).push(i)
    })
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

  const monthPrefix = `${year}-${String(m + 1).padStart(2, '0')}`
  const monthCount = Object.entries(byDate)
    .filter(([date]) => date.startsWith(monthPrefix))
    .reduce((sum, [, list]) => sum + list.length, 0)

  const shift = (n) => {
    setMonth(new Date(year, m + n, 1))
    setSelected(null)
  }

  const goToday = () => {
    const d = new Date()
    setMonth(new Date(d.getFullYear(), d.getMonth(), 1))
    setSelected(today)
  }

  const selectedItems = selected ? byDate[selected] || [] : []

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      {/* Header */}
      <div className="bg-primary px-4 py-3 text-white">
        <div className="flex items-center justify-between">
          <button
            onClick={() => shift(-1)}
            aria-label="Bulan sebelumnya"
            className="rounded-lg p-1.5 transition hover:bg-white/15"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="text-center">
            <p className="text-sm font-semibold capitalize">
              {month.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
            </p>
            <p className="text-xs text-white/80">
              {monthCount > 0 ? `${monthCount} jadwal bulan ini` : 'Tidak ada jadwal bulan ini'}
            </p>
          </div>

          <button
            onClick={() => shift(1)}
            aria-label="Bulan berikutnya"
            className="rounded-lg p-1.5 transition hover:bg-white/15"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="p-3">
        {/* Nama hari */}
        <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium">
          {DAYS.map((d, i) => (
            <div key={d} className={`py-1.5 ${i === 6 ? 'text-danger/70' : 'text-text-muted'}`}>
              {d}
            </div>
          ))}
        </div>

        {/* Tanggal */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((iso, i) => {
            if (!iso) return <div key={`b${i}`} />

            const list = byDate[iso]
            const has = Boolean(list)
            const isToday = iso === today
            const isPast = iso < today
            const isSelected = iso === selected
            const isSunday = i % 7 === 6

            let style = 'text-text hover:bg-background'
            if (isSunday) style = 'text-danger/70 hover:bg-background'
            if (has) style = 'bg-info/10 font-semibold text-info hover:bg-info/20'
            if (has && isPast) style = 'bg-border/60 font-semibold text-text-muted hover:bg-border'
            if (isToday) style = 'bg-primary font-bold text-white hover:bg-primary-hover'
            if (isSelected && !isToday) style += ' ring-2 ring-primary'

            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelected(isSelected ? null : iso)}
                aria-label={`${formatDate(iso)}${has ? `, ${list.length} jadwal imunisasi` : ''}`}
                aria-pressed={isSelected}
                className={`relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition ${style}`}
              >
                {Number(iso.slice(8))}

                {/* Penanda jadwal: titik per jadwal (maks. 3) */}
                {has && (
                  <span className="absolute bottom-1 flex gap-0.5">
                    {list.slice(0, 3).map((_, k) => (
                      <span
                        key={k}
                        className={`h-1.5 w-1.5 rounded-full ${
                          isToday ? 'bg-white' : isPast ? 'bg-text-muted' : 'bg-info'
                        }`}
                      />
                    ))}
                  </span>
                )}

                {/* Lencana jumlah bila lebih dari satu */}
                {has && list.length > 1 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                    {list.length}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Legenda */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border pt-3 text-xs text-text-muted">
          <span className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-info/10">
              <span className="h-1.5 w-1.5 rounded-full bg-info" />
            </span>
            Ada jadwal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded bg-primary" /> Hari ini
          </span>
          <span className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-white">
              2
            </span>
            Lebih dari satu
          </span>
        </div>

        <button
          onClick={goToday}
          className="mt-3 w-full rounded-lg border border-border py-1.5 text-sm font-medium text-primary transition hover:bg-primary-light"
        >
          Ke hari ini
        </button>

        {/* Detail tanggal terpilih */}
        {selected && (
          <div className="mt-3 rounded-xl bg-background p-3">
            <p className="text-xs font-semibold text-text">{formatDate(selected)}</p>

            {selectedItems.length === 0 ? (
              <p className="mt-1 text-xs text-text-muted">Tidak ada jadwal imunisasi di tanggal ini.</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {selectedItems.map((s) => (
                  <li key={s.id} className="flex gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-info/10 text-info">
                      <Syringe size={16} />
                    </span>
                    <div className="min-w-0 text-xs">
                      <p className="font-medium text-text">{s.title}</p>
                      {s.time && (
                        <p className="flex items-center gap-1 text-text-muted">
                          <Clock size={11} /> {s.time} WIB
                        </p>
                      )}
                      <p className="flex items-center gap-1 text-text-muted">
                        <MapPin size={11} /> {s.location}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  )
}