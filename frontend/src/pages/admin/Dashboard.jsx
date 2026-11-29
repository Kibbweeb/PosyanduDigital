import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, Building2, Baby, AlertTriangle, Newspaper, Syringe, Megaphone, ArrowRight,
} from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import StatCard from '../../components/puskesmas/StatCard'
import StatusDistribution from '../../components/puskesmas/StatusDistribution'
import RoleDistribution from '../../components/admin/RoleDistribution'
import { useAuth } from '../../hooks/useAuth'
import { getAdminSummary } from '../../services/adminService'

const columns = [
  { key: 'name', header: 'Puskesmas', render: (r) => <span className="font-medium text-text">{r.name}</span> },
  { key: 'parents', header: 'Keluarga' },
  { key: 'children', header: 'Anak' },
  { key: 'measured', header: 'Terukur' },
  { key: 'stunting', header: 'Kasus' },
  {
    key: 'prevalence',
    header: 'Prevalensi',
    render: (r) => {
      if (!r.measured) return <Badge>Belum ada data</Badge>
      const variant = r.prevalence >= 20 ? 'danger' : r.prevalence >= 10 ? 'warning' : 'success'
      return <Badge variant={variant}>{r.prevalence}%</Badge>
    },
  },
]

const activityIcon = { info: Newspaper, imunisasi: Syringe }

function formatWaktu(iso) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAdminSummary()
      .then(setData)
      .catch(() => setError('Gagal memuat data dashboard.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loading />

  if (error || !data) {
    return (
      <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">
        {error || 'Data tidak tersedia.'}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-text">Halo, {user.name}</h1>
        <p className="text-sm text-text-muted">Ringkasan seluruh sistem pencegahan stunting.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Users} label="Total akun" value={data.totalUsers} hint={`${data.roleCount.user} warga`} />
        <StatCard icon={Building2} label="Puskesmas" value={data.totalPuskesmas} tone="info" />
        <StatCard icon={Baby} label="Anak terdaftar" value={data.totalChildren} hint={`${data.measured} sudah terukur`} />
        <StatCard
          icon={AlertTriangle}
          label="Kasus stunting"
          value={data.stunting}
          hint={`Prevalensi ${data.prevalence}%`}
          tone="danger"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Sebaran Status Gizi" subtitle="Seluruh puskesmas, pengukuran terakhir tiap anak">
          <StatusDistribution counts={data.counts} total={data.measured} />
        </Card>
        <Card title="Komposisi Akun">
          <RoleDistribution counts={data.roleCount} total={data.totalUsers} />
        </Card>
      </div>

      <Card title="Perbandingan Antar Puskesmas" subtitle="Berdasarkan puskesmas yang dipilih warga saat mendaftar" padding={false}>
        <div className="p-3 pt-4">
          <Table columns={columns} data={data.perPuskesmas} emptyText="Belum ada puskesmas terdaftar." />
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card title="Aktivitas Terbaru" className="lg:col-span-2">
          {data.activity.length === 0 ? (
            <p className="py-6 text-center text-sm text-text-muted">Belum ada aktivitas.</p>
          ) : (
            <ul className="space-y-3">
              {data.activity.map((a) => {
                const Icon = activityIcon[a.type] || Megaphone
                return (
                  <li key={a.id} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                      <Icon size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-text">{a.text}</p>
                      <p className="text-xs text-text-muted">{a.by} · {formatWaktu(a.at)}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <Card title="Pintasan">
          <ul className="space-y-2 text-sm">
            {[
              ['/admin/users', 'Kelola user'],
              ['/admin/puskesmas', 'Kelola puskesmas'],
              ['/admin/content', 'Kelola konten'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-text hover:bg-background"
                >
                  {label} <ArrowRight size={14} className="text-text-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-text-muted">
            {data.information} informasi dan {data.schedules} jadwal imunisasi tercatat.
          </p>
        </Card>
      </div>
    </div>
  )
}