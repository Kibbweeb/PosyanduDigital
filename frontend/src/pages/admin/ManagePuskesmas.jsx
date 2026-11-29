import { useEffect, useMemo, useState, useCallback } from 'react'
import { Plus, Search, Pencil, Trash2, Power, Phone, MapPin, Users, Baby } from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Loading from '../../components/common/Loading'
import PuskesmasForm from '../../components/admin/PuskesmasForm'
import {
  getPuskesmasAdminList, createPuskesmas, updatePuskesmas, deletePuskesmas,
} from '../../services/puskesmasAdminService'

export default function ManagePuskesmas() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toDelete, setToDelete] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    try {
      setItems(await getPuskesmasAdminList())
    } catch {
      setError('Gagal memuat data puskesmas.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (p) => p.name.toLowerCase().includes(q) || p.area.toLowerCase().includes(q),
    )
  }, [items, query])

  const openCreate = () => { setEditing(null); setFormOpen(true) }
  const openEdit = (p) => { setEditing(p); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditing(null) }

  const handleSubmit = async (data) => {
    setError('')
    try {
      if (editing) await updatePuskesmas(editing.id, data)
      else await createPuskesmas(data)
      closeForm()
      await load()
    } catch {
      setError('Gagal menyimpan data, coba lagi.')
    }
  }

  const toggleActive = async (p) => {
    setError('')
    try {
      await updatePuskesmas(p.id, { isActive: !p.isActive })
      await load()
    } catch {
      setError('Gagal mengubah status.')
    }
  }

  const askDelete = (p) => { setDeleteError(''); setToDelete(p) }

  const confirmDelete = async () => {
    setDeleting(true)
    setDeleteError('')
    try {
      await deletePuskesmas(toDelete.id)
      setToDelete(null)
      await load()
    } catch (err) {
      setDeleteError(err.response?.data?.message || err.message || 'Gagal menghapus.')
    } finally {
      setDeleting(false)
    }
  }

  const activeCount = items.filter((p) => p.isActive).length

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-primary">Kelola Puskesmas</h1>
          <p className="text-sm text-text-muted">
            {items.length} puskesmas terdaftar, {activeCount} aktif.
          </p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Tambah</Button>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama puskesmas atau wilayah..."
          className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {loading ? (
        <Loading />
      ) : shown.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface py-12 text-center text-sm text-text-muted">
          {items.length ? 'Tidak ada puskesmas yang cocok.' : 'Belum ada puskesmas. Klik "Tambah".'}
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((p) => (
            <Card key={p.id} className={p.isActive ? '' : 'opacity-70'}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold text-text">{p.name}</h3>
                  <p className="text-sm text-text-muted">{p.area}</p>
                </div>
                <Badge variant={p.isActive ? 'success' : 'neutral'}>
                  {p.isActive ? 'Aktif' : 'Nonaktif'}
                </Badge>
              </div>

              <ul className="mt-3 space-y-1 text-sm text-text-muted">
                <li className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 shrink-0" /> {p.address}
                </li>
                {p.phone && (
                  <li className="flex items-center gap-2">
                    <Phone size={14} className="shrink-0" /> {p.phone}
                  </li>
                )}
              </ul>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-xl bg-background p-2.5">
                  <Users size={16} className="text-primary" />
                  <span className="text-sm text-text"><b>{p.parents}</b> keluarga</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-background p-2.5">
                  <Baby size={16} className="text-primary" />
                  <span className="text-sm text-text"><b>{p.children}</b> anak</span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                <button
                  onClick={() => openEdit(p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-text hover:bg-background"
                >
                  <Pencil size={14} /> Ubah
                </button>
                <button
                  onClick={() => toggleActive(p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-text hover:bg-background"
                >
                  <Power size={14} /> {p.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <button
                  onClick={() => askDelete(p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-danger/30 px-3 py-1.5 text-xs text-danger hover:bg-danger/10"
                >
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Ubah Puskesmas' : 'Tambah Puskesmas'}>
        <PuskesmasForm
          key={editing?.id ?? 'new'}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          defaultValues={editing}
        />
      </Modal>

      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title="Hapus puskesmas?"
        footer={
          <>
            <Button variant="outline" onClick={() => setToDelete(null)}>Batal</Button>
            <Button variant="danger" loading={deleting} onClick={confirmDelete}>Hapus</Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">
          <span className="font-medium text-text">{toDelete?.name}</span> akan dihapus permanen.
        </p>
        {deleteError && (
          <p className="mt-3 rounded-lg border border-danger/30 bg-danger/10 p-2 text-sm text-danger">
            {deleteError}
          </p>
        )}
      </Modal>
    </div>
  )
}