import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronRight } from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import Loading from '../../components/common/Loading'
import { getMonitoringList } from '../../services/puskesmasService'
import { formatAge } from '../../utils/calculateAge'
import { formatDate } from '../../utils/formatDate'
import { STUNTING_STATUS, GENDER } from '../../utils/constants'

const FILTERS = [
  ['all', 'Semua'],
  ['sangat_pendek', 'Sangat Pendek'],
  ['pendek', 'Pendek'],
  ['normal', 'Normal'],
  ['tinggi', 'Tinggi'],
  ['belum', 'Belum diukur'],
]

const RISK_ORDER = { sangat_pendek: 0, pendek: 1, null: 2, normal: 3, tinggi: 4 }
const PAGE_SIZE = 10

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
  { key: 'gender', header: 'JK', render: (r) => GENDER[r.gender] },
  { key: 'ageMonths', header: 'Usia', render: (r) => formatAge(r.ageMonths) },
  { key: 'height', header: 'Tinggi', render: (r) => (r.height ? `${r.height} cm` : '-') },
  { key: 'zScore', header: 'Z-score', render: (r) => r.zScore ?? '-' },
  {
    key: 'lastDate',
    header: 'Terakhir diukur',
    render: (r) =>
      r.lastDate ? formatDate(r.lastDate, { weekday: undefined, month: 'short' }) : '-',
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => {
      const s = STUNTING_STATUS[r.status]
      return s ? <Badge variant={s.variant}>{s.label}</Badge> : <Badge>Belum diukur</Badge>
    },
  },
  {
    key: 'detail',
    header: '',
    render: (r) => (
      <Link
        to={`/puskesmas/monitoring/${r.id}`}
        className="inline-flex items-center gap-0.5 text-sm font-medium text-primary hover:underline"
      >
        Detail <ChevronRight size={14} />
      </Link>
    ),
  },
]

export default function MonitoringGrowth() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [limit, setLimit] = useState(PAGE_SIZE)

  useEffect(() => {
    getMonitoringList()
      .then(setItems)
      .catch(() => setError('Gagal memuat data anak.'))
      .finally(() => setLoading(false))
  }, [])

  const counts = useMemo(() => {
    const c = { all: items.length, belum: 0, sangat_pendek: 0, pendek: 0, normal: 0, tinggi: 0 }
    items.forEach((i) => { c[i.status || 'belum'] += 1 })
    return c
  }, [items])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items
      .filter((i) => {
        const key = i.status || 'belum'
        if (filter !== 'all' && key !== filter) return false
        if (!q) return true
        return i.name.toLowerCase().includes(q) || i.parentName.toLowerCase().includes(q)
      })
      .sort((a, b) => RISK_ORDER[a.status] - RISK_ORDER[b.status] || a.name.localeCompare(b.name))
  }, [items, query, filter])

  const shown = filtered.slice(0, limit)

  const changeFilter = (k) => { setFilter(k); setLimit(PAGE_SIZE) }
  const changeQuery = (v) => { setQuery(v); setLimit(PAGE_SIZE) }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-primary">Pantau Pertumbuhan</h1>
        <p className="text-sm text-text-muted">Pantau status pertumbuhan seluruh anak di wilayah Anda.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <Card>
        <div className="space-y-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder="Cari nama anak atau orang tua..."
              className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {FILTERS.map(([k, label]) => (
              <button
                key={k}
                onClick={() => changeFilter(k)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${
                  filter === k
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-surface text-text-muted hover:bg-primary-light'
                }`}
              >
                {label} ({counts[k]})
              </button>
            ))}
          </div>
        </div>
      </Card>

      {loading ? (
        <Loading />
      ) : (
        <>
          <Table
            columns={columns}
            data={shown}
            emptyText={items.length ? 'Tidak ada anak yang cocok dengan pencarian.' : 'Belum ada anak terdaftar.'}
          />

          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-text-muted">
              Menampilkan {shown.length} dari {filtered.length} anak
            </p>
            {filtered.length > shown.length && (
              <Button variant="outline" size="sm" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
                Tampilkan lebih banyak
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  )
}