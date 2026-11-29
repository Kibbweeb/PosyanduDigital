import { useEffect, useMemo, useState, useCallback } from 'react'
import { Plus, Search, AlertTriangle } from 'lucide-react'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Loading from '../../components/common/Loading'
import ImmunizationCard from '../../components/imunization/ImmunizationCard'
import ImmunizationForm from '../../components/imunization/ImmunizationForm'
import ImmunizationStats from '../../components/imunization/ScheduleCalendar'
import {
  getImmunizations, createImmunization, updateImmunization, deleteImmunization, findConflict,
} from '../../services/immunizationService'
import { todayISO, daysUntil } from '../../utils/formatDate'

const TABS = [
  ['upcoming', 'Akan Datang'],
  ['past', 'Selesai'],
  ['all', 'Semua'],
]

export default function ImmunizationManage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('upcoming')
  const [query, setQuery] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)   // item yang diubah
  const [template, setTemplate] = useState(null) // item yang diduplikasi
  const [conflict, setConflict] = useState(null) // { data, existing }

  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    try {
      setItems(await getImmunizations())
    } catch {
      setError('Gagal memuat jadwal.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const today = todayISO()
  const upcoming = useMemo(() => items.filter((i) => i.date >= today), [items, today])
  const past = useMemo(() => items.filter((i) => i.date < today), [items, today])
  const thisWeek = upcoming.filter((i) => daysUntil(i.date) <= 7).length

  const shown = useMemo(() => {
    const base = tab === 'upcoming' ? upcoming : tab === 'past' ? [...past].reverse() : items
    const q = query.trim().toLowerCase()
    if (!q) return base
    return base.filter(
      (i) => i.title.toLowerCase().includes(q) || i.location.toLowerCase().includes(q),
    )
  }, [tab, query, upcoming, past, items])

  const openCreate = () => { setEditing(null); setTemplate(null); setFormOpen(true) }
  const openEdit = (item) => { setEditing(item); setTemplate(null); setFormOpen(true) }
  const openDuplicate = (item) => {
    const { id: _id, date: _date, ...rest } = item // tanggal dikosongkan agar diisi ulang
    setEditing(null)
    setTemplate(rest)
    setFormOpen(true)
  }
  const closeForm = () => { setFormOpen(false); setEditing(null); setTemplate(null) }

  const save = async (data) => {
    setError('')
    try {
      if (editing) await updateImmunization(editing.id, data)
      else await createImmunization(data)
      setConflict(null)
      closeForm()
      await load()
    } catch {
      setError('Gagal menyimpan jadwal, coba lagi.')
    }
  }

  const handleSubmit = async (data) => {
    const existing = findConflict(items, data, editing?.id)
    if (existing) {
      setConflict({ data, existing })
      return
    }
    await save(data)
  }

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteImmunization(toDelete.id)
      setToDelete(null)
      await load()
    } catch {
      setError('Gagal menghapus jadwal.')
    } finally {
      setDeleting(false)
    }
  }

  const emptyText = query
    ? 'Tidak ada jadwal yang cocok dengan pencarian.'
    : tab === 'upcoming'
    ? 'Belum ada jadwal mendatang. Klik "Buat Jadwal" untuk menambahkan.'
    : 'Belum ada jadwal.'

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-primary">Kelola Imunisasi</h1>
          <p className="text-sm text-text-muted">Buat dan atur jadwal imunisasi untuk warga.</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Buat Jadwal</Button>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <ImmunizationStats upcoming={upcoming.length} past={past.length} thisWeek={thisWeek} />

      <div className="space-y-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari jenis imunisasi atau lokasi..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto">
          {TABS.map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${
                tab === k
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-surface text-text-muted hover:bg-primary-light'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : shown.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface py-12 text-center text-sm text-text-muted">
          {emptyText}
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((i) => (
            <ImmunizationCard
              key={i.id}
              item={i}
              onEdit={openEdit}
              onDelete={setToDelete}
              onDuplicate={openDuplicate}
            />
          ))}
        </div>
      )}

      {/* Form buat / ubah / duplikat */}
      <Modal
        open={formOpen}
        onClose={closeForm}
        title={editing ? 'Ubah Jadwal Imunisasi' : template ? 'Duplikat Jadwal' : 'Buat Jadwal Imunisasi'}
      >
        <ImmunizationForm
          key={editing?.id ?? (template ? 'dup' : 'new')}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          defaultValues={editing || template}
        />
      </Modal>

      {/* Peringatan bentrok */}
      <Modal
        open={Boolean(conflict)}
        onClose={() => setConflict(null)}
        title="Jadwal bentrok"
        footer={
          <>
            <Button variant="outline" onClick={() => setConflict(null)}>Kembali</Button>
            <Button onClick={() => save(conflict.data)}>Tetap Simpan</Button>
          </>
        }
      >
        <div className="flex items-start gap-3">
          <AlertTriangle size={22} className="mt-0.5 shrink-0 text-warning" />
          <p className="text-sm text-text-muted">
            Sudah ada jadwal <span className="font-medium text-text">{conflict?.existing.title}</span> di
            lokasi, tanggal, dan jam yang sama. Apakah tetap ingin menyimpan jadwal ini?
          </p>
        </div>
      </Modal>

      {/* Konfirmasi hapus */}
      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title="Hapus jadwal?"
        footer={
          <>
            <Button variant="outline" onClick={() => setToDelete(null)}>Batal</Button>
            <Button variant="danger" loading={deleting} onClick={confirmDelete}>Hapus</Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">
          Jadwal <span className="font-medium text-text">{toDelete?.title}</span> akan dihapus dan tidak lagi
          terlihat oleh warga.
        </p>
      </Modal>
    </div>
  )
}