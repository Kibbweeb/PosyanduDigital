import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Phone, MapPin, Plus, Baby } from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Loading from '../../components/common/Loading'
import GrowthForm from '../../components/growth/GrowthForm'
import GrowthChart from '../../components/growth/GrowthChart'
import StuntingResult from '../../components/growth/StuntingResult'
import { getChildMonitoring } from '../../services/puskesmasService'
import { addGrowth } from '../../services/growthService'
import { calculateAgeMonths, formatAge } from '../../utils/calculateAge'
import { formatDate } from '../../utils/formatDate'
import { STUNTING_STATUS, GENDER } from '../../utils/constants'

const columns = [
  { key: 'date', header: 'Tanggal', render: (r) => formatDate(r.date, { weekday: undefined, month: 'short' }) },
  { key: 'ageMonths', header: 'Usia', render: (r) => `${r.ageMonths} bln` },
  { key: 'height', header: 'Tinggi (cm)' },
  { key: 'weight', header: 'Berat (kg)' },
  { key: 'zScore', header: 'Z-score' },
  {
    key: 'status',
    header: 'Status',
    render: (r) => {
      const s = STUNTING_STATUS[r.status]
      return s ? <Badge variant={s.variant}>{s.label}</Badge> : '-'
    },
  },
]

export default function MonitoringDetail() {
  const { childId } = useParams()
  const [data, setData] = useState(undefined) // undefined = memuat, null = tidak ditemukan
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)

  const load = useCallback(async () => {
    try {
      setData(await getChildMonitoring(childId))
    } catch {
      setError('Gagal memuat data anak.')
      setData(null)
    }
  }, [childId])

  useEffect(() => { load() }, [load])

  if (data === undefined) return <Loading />

  if (data === null) {
    return (
      <div className="mx-auto max-w-2xl space-y-3">
        <Link to="/puskesmas/monitoring" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary">
          <ArrowLeft size={16} /> Kembali
        </Link>
        <div className="rounded-xl border border-border bg-surface p-6 text-center text-sm text-text-muted">
          {error || 'Data anak tidak ditemukan.'}
        </div>
      </div>
    )
  }

  const { child, parent, history, milestoneCount } = data
  const latest = history[history.length - 1] || null
  const ageMonths = calculateAgeMonths(child.birthDate)

  const handleSubmit = async (form) => {
    await addGrowth(child, form)
    setFormOpen(false)
    await load()
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link to="/puskesmas/monitoring" className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary">
        <ArrowLeft size={16} /> Kembali ke daftar
      </Link>

      {/* Profil */}
      <div className="rounded-2xl bg-primary p-5 text-white">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">{child.name}</h1>
            <p className="mt-1 text-sm text-white/90">
              {GENDER[child.gender]} · {formatAge(ageMonths)} · lahir {formatDate(child.birthDate, { weekday: undefined })}
            </p>
          </div>
          <Button variant="secondary" icon={Plus} onClick={() => setFormOpen(true)}>
            Input Pengukuran
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Orang tua */}
        <Card title="Orang Tua / Wali">
          <p className="font-medium text-text">{parent.name}</p>
          <ul className="mt-2 space-y-2 text-sm text-text-muted">
            {parent.phone ? (
              <li className="flex items-center gap-2">
                <Phone size={14} className="shrink-0" />
                <a href={`tel:${parent.phone}`} className="text-primary hover:underline">{parent.phone}</a>
              </li>
            ) : (
              <li className="text-xs">Nomor HP tidak tersedia.</li>
            )}
            {parent.address && (
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" /> {parent.address}
              </li>
            )}
          </ul>
          <div className="mt-4 flex items-center gap-2 rounded-xl border-l-4 border-milestone bg-milestone/5 p-3 text-sm">
            <Baby size={18} className="text-milestone" />
            <span className="text-text-muted">{milestoneCount} milestone tercatat</span>
          </div>
        </Card>

        {/* Hasil terakhir */}
        <div className="lg:col-span-2">
          {latest ? (
            <StuntingResult result={latest} childName={child.name} />
          ) : (
            <Card title="Hasil Deteksi">
              <p className="py-6 text-center text-sm text-text-muted">Anak ini belum pernah diukur.</p>
            </Card>
          )}
        </div>
      </div>

      <Card title="Grafik Tinggi Badan">
        {history.length ? (
          <GrowthChart records={history} gender={child.gender} />
        ) : (
          <p className="py-8 text-center text-sm text-text-muted">Grafik muncul setelah ada data pengukuran.</p>
        )}
      </Card>

      <Card title="Riwayat Pengukuran" padding={false}>
        <div className="p-3">
          <Table columns={columns} data={[...history].reverse()} emptyText="Belum ada riwayat pengukuran." />
        </div>
      </Card>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Input Pengukuran">
        <GrowthForm onSubmit={handleSubmit} minDate={child.birthDate} childName={child.name} />
      </Modal>
    </div>
  )
}