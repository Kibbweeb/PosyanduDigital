import { useEffect, useState, useCallback } from 'react'
import { Link } from "react-router-dom";
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Table from '../../components/common/Table'
import ChildSelector from '../../components/child/ChildSelector'
import GrowthForm from '../../components/growth/GrowthForm'
import StuntingResult from '../../components/growth/StuntingResult'
import GrowthChart from '../../components/growth/GrowthChart'
import { useChildren } from '../../hooks/useChildren'
import { getGrowthHistory, addGrowth } from '../../services/growthService'
// import { STUNTING_STATUS } from '../../utils/constants'

const columns = [
  {
    key: 'date',
    header: 'Tanggal',
    render: (r) => new Date(r.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
  },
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

export default function Growth() {
  const { selectedChild } = useChildren()
  const [records, setRecords] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!selectedChild) return
    setLoading(true)
    try {
      setRecords(await getGrowthHistory(selectedChild.id))
    } catch {
      setError('Gagal memuat riwayat pertumbuhan.')
    } finally {
      setLoading(false)
    }
  }, [selectedChild])

  useEffect(() => {
    setResult(null)
    setError('')
    load()
  }, [load])

  if (!selectedChild) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 text-center text-sm text-text-muted">
        Data anak tidak ditemukan.{" "}
        <Link
          to="/user/child"
          className="text-primary font-medium hover:underline"
        >
          Buka Profil Anak
        </Link>
      </div>
    );
  }

  const handleSubmit = async (data) => {
    setError('')
    try {
      const saved = await addGrowth(selectedChild, data)
      setResult(saved)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan data, coba lagi.')
    }
  }

  const history = [...records].reverse() // terbaru di atas

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Pertumbuhan</h1>
          <p className="text-sm text-text-muted">Catat pengukuran dan pantau risiko stunting.</p>
        </div>
        <ChildSelector />
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Input Data Pengukuran">
          <GrowthForm
            onSubmit={handleSubmit}
            minDate={selectedChild.birthDate}
            childName={selectedChild.name}
          />
        </Card>

        <div className="space-y-5">
          {result ? (
            <StuntingResult result={result} childName={selectedChild.name} />
          ) : (
            <Card title="Hasil Deteksi">
              <p className="py-6 text-center text-sm text-text-muted">
                Hasil akan tampil di sini setelah data pengukuran disimpan.
              </p>
            </Card>
          )}
        </div>
      </div>

      <Card title="Grafik Tinggi Badan" subtitle="Dibandingkan dengan rata-rata dan batas pendek sesuai usia">
        {records.length ? (
          <GrowthChart records={records} gender={selectedChild.gender} />
        ) : (
          <p className="py-8 text-center text-sm text-text-muted">
            Grafik muncul setelah ada data pengukuran.
          </p>
        )}
      </Card>

      <Card title="Riwayat Pengukuran" padding={false}>
        <div className="p-3">
          <Table columns={columns} data={history} loading={loading} emptyText="Belum ada riwayat pengukuran." />
        </div>
      </Card>
    </div>
  )
}