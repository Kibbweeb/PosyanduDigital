import { useEffect, useMemo, useState } from 'react'
import { CalendarX } from 'lucide-react'
import Card from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import ImmunizationCard from '../../components/imunization/ImmunizationCard'
import ScheduleCalendar from '../../components/imunization/ScheduleCalendar'
import { getImmunizations } from '../../services/immunizationService'
import { todayISO } from '../../utils/formatDate'

export default function Immunization() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('upcoming')

  useEffect(() => {
    getImmunizations()
      .then(setItems)
      .catch(() => setError('Gagal memuat jadwal imunisasi.'))
      .finally(() => setLoading(false))
  }, [])

  const { upcoming, past } = useMemo(() => {
    const today = todayISO()
    return {
      upcoming: items.filter((i) => i.date >= today),
      past: items.filter((i) => i.date < today).reverse(),
    }
  }, [items])

  const shown = tab === 'upcoming' ? upcoming : past

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-primary">Imunisasi</h1>
        <p className="text-sm text-text-muted">Jadwal imunisasi dari puskesmas di wilayah Anda.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="flex gap-2">
            {[
              ['upcoming', `Akan Datang (${upcoming.length})`],
              ['past', `Riwayat (${past.length})`],
            ].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  tab === k
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-surface text-text-muted hover:bg-primary-light'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {loading ? (
            <Loading />
          ) : shown.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-surface py-12 text-center">
              <CalendarX size={32} className="text-text-muted" />
              <p className="text-sm text-text-muted">
                {tab === 'upcoming' ? 'Belum ada jadwal imunisasi mendatang.' : 'Belum ada riwayat jadwal.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {shown.map((i) => <ImmunizationCard key={i.id} item={i} />)}
            </div>
          )}
        </div>

        <Card title="Kalender" className="h-fit lg:sticky lg:top-6">
          <ScheduleCalendar items={items} />
        </Card>
      </div>

      <p className="text-xs text-text-muted">
        Jadwal dapat berubah. Untuk memastikan jenis imunisasi yang dibutuhkan anak Anda, tanyakan ke petugas puskesmas
        atau periksa Buku KIA.
      </p>
    </div>
  )
}