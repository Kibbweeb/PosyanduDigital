import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import Loading from '../../components/common/Loading'
import InformationCard from '../../components/information/InformationCard'
import { CategoryFilter } from '../puskesmas/Information'
import { getInformation } from '../../services/informationService'

export default function UserInformation() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    getInformation()
      .then((d) => setItems(d ?? []))
      .catch(() => setError('Gagal memuat informasi.'))
      .finally(() => setLoading(false))
  }, [])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((i) => {
      if (filter !== 'all' && i.category !== filter) return false
      return !q || i.title.toLowerCase().includes(q) || i.content.toLowerCase().includes(q)
    })
  }, [items, query, filter])

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-primary">Informasi</h1>
        <p className="text-sm text-text-muted">Edukasi dan pengumuman dari puskesmas di wilayah Anda.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <div className="space-y-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari informasi..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <CategoryFilter value={filter} onChange={setFilter} />
      </div>

      {loading ? (
        <Loading />
      ) : shown.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface py-12 text-center text-sm text-text-muted">
          Belum ada informasi.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((i) => <InformationCard key={i.id} item={i} />)}
        </div>
      )}
    </div>
  )
}