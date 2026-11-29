import { useEffect, useMemo, useState, useCallback } from 'react'
import { Plus, Search } from 'lucide-react'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Loading from '../../components/common/Loading'
import InformationCard from '../../components/information/InformationCard'
import InformationForm from '../../components/information/InformationForm'
import { useAuth } from '../../hooks/useAuth'
import {
  getInformation, createInformation, updateInformation, deleteInformation,
} from '../../services/informationService'
import { INFO_CATEGORIES } from '../../utils/constants'

export default function Information() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    try {
      setItems(await getInformation())
    } catch {
      setError('Gagal memuat informasi.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((i) => {
      if (filter !== 'all' && i.category !== filter) return false
      return !q || i.title.toLowerCase().includes(q) || i.content.toLowerCase().includes(q)
    })
  }, [items, query, filter])

  const openCreate = () => { setEditing(null); setFormOpen(true) }
  const openEdit = (item) => { setEditing(item); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditing(null) }

  const handleSubmit = async (data) => {
    setError('')
    try {
      if (editing) await updateInformation(editing.id, data)
      else await createInformation(data, user.name)
      closeForm()
      await load()
    } catch {
      setError('Gagal menyimpan informasi, coba lagi.')
    }
  }

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteInformation(toDelete.id)
      setToDelete(null)
      await load()
    } catch {
      setError('Gagal menghapus informasi.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-primary">Informasi</h1>
          <p className="text-sm text-text-muted">Bagikan edukasi dan pengumuman untuk warga.</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Tulis</Button>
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
            placeholder="Cari judul atau isi informasi..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <CategoryFilter value={filter} onChange={setFilter} />
      </div>

      {loading ? (
        <Loading />
      ) : shown.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface py-12 text-center text-sm text-text-muted">
          {items.length ? 'Tidak ada informasi yang cocok.' : 'Belum ada informasi. Klik "Tulis" untuk membuat.'}
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((i) => (
            <InformationCard key={i.id} item={i} onEdit={openEdit} onDelete={setToDelete} />
          ))}
        </div>
      )}

      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Ubah Informasi' : 'Tulis Informasi'}>
        <InformationForm
          key={editing?.id ?? 'new'}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          defaultValues={editing}
        />
      </Modal>

      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title="Hapus informasi?"
        footer={
          <>
            <Button variant="outline" onClick={() => setToDelete(null)}>Batal</Button>
            <Button variant="danger" loading={deleting} onClick={confirmDelete}>Hapus</Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">
          <span className="font-medium text-text">{toDelete?.title}</span> akan dihapus dan tidak lagi terlihat oleh warga.
        </p>
      </Modal>
    </div>
  )
}

export function CategoryFilter({ value, onChange }) {
  const options = [['all', 'Semua'], ...Object.entries(INFO_CATEGORIES).map(([k, v]) => [k, v.label])]
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {options.map(([k, label]) => (
        <button
          key={k}
          onClick={() => onChange(k)}
          className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${
            value === k
              ? 'border-primary bg-primary text-white'
              : 'border-border bg-surface text-text-muted hover:bg-primary-light'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}