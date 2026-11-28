import { useEffect, useMemo, useState } from 'react'
import { Baby } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../../components/common/Card'
import Loading from '../../components/common/Loading'
import ChildSelector from '../../components/child/ChildSelector'
import MilestoneTimeline from '../../components/milestone/MilestoneTimeline'
import { useChildren } from '../../hooks/useChildren'
import { getAchievedMilestones, setMilestoneAchieved } from '../../services/milestoneService'
import { calculateAgeMonths, formatAge } from '../../utils/calculateAge'
import { milestones, CATEGORIES } from '../../utils/milestoneData'

export default function Milestone() {
  const { selectedChild } = useChildren()
  const [achieved, setAchieved] = useState({})
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!selectedChild) return
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getAchievedMilestones(selectedChild.id)
        if (!cancelled) setAchieved(data)
      } catch {
        if (!cancelled) setError('Gagal memuat data milestone.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [selectedChild])

  const ageMonths = selectedChild ? calculateAgeMonths(selectedChild.birthDate) : 0

  const stats = useMemo(() => {
    const due = milestones.filter((m) => m.month <= ageMonths)
    const dueDone = due.filter((m) => achieved[m.id]).length
    const total = Object.keys(achieved).length
    return { dueTotal: due.length, dueDone, total }
  }, [achieved, ageMonths])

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

  const handleToggle = async (id, value) => {
    setBusyId(id)
    setError('')
    try {
      await setMilestoneAchieved(selectedChild.id, id, value)
      setAchieved((prev) => {
        const next = { ...prev }
        if (value) next[id] = new Date().toISOString().split('T')[0]
        else delete next[id]
        return next
      })
    } catch {
      setError('Gagal menyimpan perubahan, coba lagi.')
    } finally {
      setBusyId(null)
    }
  }

  const visible = filter === 'all' ? milestones : milestones.filter((m) => m.category === filter)
  const percent = stats.dueTotal ? Math.round((stats.dueDone / stats.dueTotal) * 100) : 0

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-milestone">Milestone</h1>
          <p className="text-sm text-text-muted">Tahapan perkembangan sesuai usia anak.</p>
        </div>
        <ChildSelector />
      </div>

      {/* Ringkasan */}
      <div className="rounded-2xl bg-milestone p-5 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
            <Baby size={24} />
          </span>
          <div>
            <p className="font-semibold">{selectedChild.name}</p>
            <p className="text-sm text-white/80">{formatAge(ageMonths)}</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-sm">
            <span>Milestone sesuai usia</span>
            <span className="font-medium">{stats.dueDone} dari {stats.dueTotal}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/25">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-2 text-xs text-white/80">{stats.total} milestone sudah dicatat secara keseluruhan</p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      {/* Filter */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {[['all', 'Semua'], ...Object.entries(CATEGORIES).map(([k, v]) => [k, v.label])].map(([k, label]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${
              filter === k
                ? 'border-milestone bg-milestone text-white'
                : 'border-border bg-surface text-text-muted hover:bg-milestone/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <Card>
        {loading ? (
          <Loading />
        ) : (
          <MilestoneTimeline
            items={visible}
            ageMonths={ageMonths}
            achieved={achieved}
            onToggle={handleToggle}
            busyId={busyId}
          />
        )}
      </Card>

      <p className="text-xs text-text-muted">
        Setiap anak berkembang dengan kecepatan berbeda. Daftar ini adalah panduan umum dan bukan alat diagnosis.
        Jika Anda khawatir dengan perkembangan anak, konsultasikan ke puskesmas.
      </p>
    </div>
  )
}