import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Baby, ClipboardCheck, AlertTriangle, Percent, Syringe, CalendarDays, MapPin, Plus, Megaphone } from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import StatCard from '../../components/puskesmas/StatCard'
import StatusDistribution from '../../components/puskesmas/StatusDistribution'
import { useAuth } from '../../hooks/useAuth'
import { getPuskesmasSummary } from '../../services/puskesmasService'
import { getUpcomingImmunizations } from '../../services/immunizationService'
import { formatAge } from '../../utils/calculateAge'
import { formatDate, daysUntil } from '../../utils/formatDate'
import { STUNTING_STATUS } from '../../utils/constants'

const columns = [
  {
    key: 'name',
    header: 'Anak',
    render: (r) => (
      <div>
        <p className="font-medium text-text">{r.name}</p>
        <p className="text-xs text-text-muted">Ortu: {r.parentName}</p>
      </div>
    ),
  },
  { key: 'ageMonths', header: 'Usia', render: (r) => formatAge(r.ageMonths) },
  { key: 'height', header: 'Tinggi', render: (r) => (r.height ? `${r.height} cm` : '-') },
  {
    key: 'status',
    header: 'Status',
    render: (r) => {
      const s = STUNTING_STATUS[r.status]
      return s ? <Badge variant={s.variant}>{s.label}</Badge> : <Badge>Belum diukur</Badge>
    },
  },
  { key: 'reason', header: 'Keterangan', className: 'min-w-56' },
]

export default function PuskesmasDashboard() {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([getPuskesmasSummary(), getUpcomingImmunizations()])
      .then(([s, sch]) => {
        setSummary(s)
        setSchedules(sch)
      })
      .catch(() => setError('Gagal memuat data dashboard.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loading />

  if (error || !summary) {
    return (
      <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">
        {error || 'Data tidak tersedia.'}
      </div>
    )
  }

  const coverage = summary.totalChildren
    ? Math.round((summary.measured / summary.totalChildren) * 100)
    : 0

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Halo, {user.name}</h1>
          <p className="text-sm text-text-muted">Ringkasan pemantauan tumbuh kembang anak di wilayah Anda.</p>
        </div>
        <Link to="/puskesmas/immunization">
          <Button icon={Plus} size="sm">Buat Jadwal Imunisasi</Button>
        </Link>
      </div>

      {/* Statistik */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={Baby}
          label="Anak terdaftar"
          value={summary.totalChildren}
          hint={`dari ${summary.totalParents} keluarga`}
        />
        <StatCard
          icon={ClipboardCheck}
          label="Sudah terukur"
          value={`${coverage}%`}
          hint={`${summary.measured} anak, ${summary.notMeasured} belum`}
          tone="info"
        />
        <StatCard
          icon={AlertTriangle}
          label="Kasus stunting"
          value={summary.stuntingCases}
          hint="Pendek + sangat pendek"
          tone="danger"
        />
        <StatCard
          icon={Percent}
          label="Prevalensi"
          value={`${summary.prevalence}%`}
          hint="Dari anak yang terukur"
          tone="warning"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Sebaran Status Gizi" subtitle="Berdasarkan pengukuran terakhir tiap anak">
          <StatusDistribution counts={summary.counts} total={summary.measured} />
        </Card>

        <Card
          title="Jadwal Imunisasi Terdekat"
          action={
            <Link to="/puskesmas/immunization" className="text-sm font-medium text-primary hover:underline">
              Kelola
            </Link>
          }
        >
          {schedules.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <p className="text-sm text-text-muted">Belum ada jadwal mendatang.</p>
              <Link to="/puskesmas/immunization">
                <Button size="sm" variant="secondary" icon={Plus}>Buat Jadwal</Button>
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {schedules.slice(0, 3).map((s) => {
                const d = daysUntil(s.date)
                return (
                  <li key={s.id} className="flex gap-3 rounded-xl border border-border p-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-info/10 text-info">
                      <Syringe size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-text">{s.title}</p>
                        <Badge variant={d <= 1 ? 'warning' : 'info'}>
                          {d === 0 ? 'Hari ini' : d === 1 ? 'Besok' : `${d} hari lagi`}
                        </Badge>
                      </div>
                      <p className="mt-1 flex items-center gap-1 text-xs text-text-muted">
                        <CalendarDays size={12} /> {formatDate(s.date, { weekday: 'short' })}
                      </p>
                      <p className="flex items-center gap-1 text-xs text-text-muted">
                        <MapPin size={12} /> {s.location}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>
      </div>

      {/* Anak perlu perhatian */}
      <Card
        title="Anak yang Perlu Perhatian"
        subtitle="Berisiko stunting, belum diukur, atau sudah lama tidak diukur"
        action={<Badge variant={summary.attention.length ? 'warning' : 'success'}>{summary.attention.length} anak</Badge>}
        padding={false}
      >
        <div className="p-3 pt-4">
          <Table
            columns={columns}
            data={summary.attention}
            emptyText="Semua anak terpantau dengan baik."
          />
        </div>
      </Card>

      <div className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Megaphone size={20} />
        </span>
        <p className="text-sm text-text-muted">
          Status gizi di dashboard ini berasal dari data yang diinput warga dan bersifat informasi awal.
          Penegakan diagnosis tetap dilakukan tenaga kesehatan.
        </p>
      </div>
    </div>
  )
}