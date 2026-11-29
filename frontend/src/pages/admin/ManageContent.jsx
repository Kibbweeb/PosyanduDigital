import { useEffect, useState, useCallback, useMemo } from 'react'
import { Plus, Pencil, Power, Newspaper, Baby, Syringe } from 'lucide-react'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import InformationCard from '../../components/information/InformationCard'
import InformationForm from '../../components/information/InformationForm'
import MilestoneForm from '../../components/admin/MilestoneForm'
import VaccineForm from '../../components/admin/VaccineForm'
import { CategoryFilter } from '../puskesmas/Information'
import { useAuth } from '../../hooks/useAuth'
import {
  getInformation, createInformation, updateInformation, deleteInformation,
} from '../../services/informationService'
import {
  getMilestoneMaster, createMilestone, updateMilestone,
  getVaccineTypes, createVaccine, updateVaccine,
} from '../../services/contentService'
import { CATEGORIES } from '../../utils/milestoneData'

const TABS = [
  ['info', 'Informasi', Newspaper],
  ['milestone', 'Milestone', Baby],
  ['vaccine', 'Vaksin', Syringe],
]

const Err = ({ children }) =>
  children ? (
    <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{children}</div>
  ) : null

/* ---------------- Tab Informasi ---------------- */
function InfoTab() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toDelete, setToDelete] = useState(null)

  const load = useCallback(async () => {
    try { setItems((await getInformation()) ?? []) }
    catch { setError('Gagal memuat informasi.') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { load() }, [load])

  const shown = useMemo(
    () => items.filter((i) => filter === 'all' || i.category === filter),
    [items, filter],
  )

  const close = () => { setFormOpen(false); setEditing(null) }

  const submit = async (data) => {
    setError('')
    try {
      if (editing) await updateInformation(editing.id, data)
      else await createInformation({ ...data, scope: 'global' }, user.name)
      close()
      await load()
    } catch { setError('Gagal menyimpan informasi.') }
  }

  const remove = async () => {
    try { await deleteInformation(toDelete.id); setToDelete(null); await load() }
    catch { setError('Gagal menghapus informasi.'); setToDelete(null) }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-text-muted">Informasi dari admin tampil untuk semua puskesmas dan warga.</p>
        <Button icon={Plus} size="sm" onClick={() => { setEditing(null); setFormOpen(true) }}>Tulis</Button>
      </div>
      <Err>{error}</Err>
      <CategoryFilter value={filter} onChange={setFilter} />

      {loading ? <Loading /> : shown.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface py-10 text-center text-sm text-text-muted">
          Belum ada informasi.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {shown.map((i) => (
            <InformationCard key={i.id} item={i} onEdit={(x) => { setEditing(x); setFormOpen(true) }} onDelete={setToDelete} />
          ))}
        </div>
      )}

      <Modal open={formOpen} onClose={close} title={editing ? 'Ubah Informasi' : 'Tulis Informasi'}>
        <InformationForm key={editing?.id ?? 'new'} onSubmit={submit} onCancel={close} defaultValues={editing} />
      </Modal>

      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title="Hapus informasi?"
        footer={<>
          <Button variant="outline" onClick={() => setToDelete(null)}>Batal</Button>
          <Button variant="danger" onClick={remove}>Hapus</Button>
        </>}
      >
        <p className="text-sm text-text-muted">
          <span className="font-medium text-text">{toDelete?.title}</span> akan dihapus.
        </p>
      </Modal>
    </div>
  )
}

/* ---------------- Tab Milestone ---------------- */
function MilestoneTab() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [category, setCategory] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const load = useCallback(async () => {
    try { setItems(await getMilestoneMaster()) }
    catch { setError('Gagal memuat milestone.') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { load() }, [load])

  const shown = items.filter((m) => category === 'all' || m.category === category)
  const close = () => { setFormOpen(false); setEditing(null) }

  const submit = async (data) => {
    setFormError('')
    try {
      if (editing) await updateMilestone(editing.id, data)
      else await createMilestone(data)
      close()
      await load()
    } catch (e) { setFormError(e.message || 'Gagal menyimpan.') }
  }

  const toggle = async (m) => {
    try { await updateMilestone(m.id, { isActive: !m.isActive }); await load() }
    catch { setError('Gagal mengubah status.') }
  }

  const columns = [
    { key: 'month', header: 'Usia', render: (m) => `${m.month} bln` },
    {
      key: 'title', header: 'Milestone',
      render: (m) => <span className={m.isActive ? 'text-text' : 'text-text-muted line-through'}>{m.title}</span>,
    },
    { key: 'category', header: 'Kategori', render: (m) => <Badge variant="milestone">{CATEGORIES[m.category]?.label}</Badge> },
    { key: 'isActive', header: 'Status', render: (m) => <Badge variant={m.isActive ? 'success' : 'neutral'}>{m.isActive ? 'Aktif' : 'Nonaktif'}</Badge> },
    {
      key: 'actions', header: 'Aksi',
      render: (m) => (
        <div className="flex gap-1">
          <button onClick={() => { setEditing(m); setFormError(''); setFormOpen(true) }} aria-label="Ubah" title="Ubah"
            className="rounded-lg border border-border p-1.5 text-text hover:bg-background"><Pencil size={15} /></button>
          <button onClick={() => toggle(m)} aria-label={m.isActive ? 'Nonaktifkan' : 'Aktifkan'} title={m.isActive ? 'Nonaktifkan' : 'Aktifkan'}
            className="rounded-lg border border-border p-1.5 text-text hover:bg-background"><Power size={15} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-text-muted">Pastikan isi dan usia sesuai Buku KIA atau KPSP.</p>
        <Button icon={Plus} size="sm" onClick={() => { setEditing(null); setFormError(''); setFormOpen(true) }}>Tambah</Button>
      </div>
      <Err>{error}</Err>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {[['all', 'Semua'], ...Object.entries(CATEGORIES).map(([k, v]) => [k, v.label])].map(([k, label]) => (
          <button key={k} onClick={() => setCategory(k)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${
              category === k ? 'border-milestone bg-milestone text-white' : 'border-border bg-surface text-text-muted hover:bg-milestone/10'
            }`}>{label}</button>
        ))}
      </div>

      {loading ? <Loading /> : <Table columns={columns} data={shown} emptyText="Belum ada milestone." />}

      <Modal open={formOpen} onClose={close} title={editing ? 'Ubah Milestone' : 'Tambah Milestone'}>
        <Err>{formError}</Err>
        <div className={formError ? 'mt-4' : ''}>
          <MilestoneForm key={editing?.id ?? 'new'} onSubmit={submit} onCancel={close} defaultValues={editing} />
        </div>
      </Modal>
    </div>
  )
}

/* ---------------- Tab Vaksin ---------------- */
function VaccineTab() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const load = useCallback(async () => {
    try { setItems(await getVaccineTypes()) }
    catch { setError('Gagal memuat jenis vaksin.') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { load() }, [load])

  const close = () => { setFormOpen(false); setEditing(null) }

  const submit = async (data) => {
    setFormError('')
    try {
      if (editing) await updateVaccine(editing.id, data)
      else await createVaccine(data)
      close()
      await load()
    } catch (e) { setFormError(e.message || 'Gagal menyimpan.') }
  }

  const toggle = async (v) => {
    try { await updateVaccine(v.id, { isActive: !v.isActive }); await load() }
    catch { setError('Gagal mengubah status.') }
  }

  const columns = [
    { key: 'name', header: 'Jenis Imunisasi', render: (v) => <span className={v.isActive ? 'font-medium text-text' : 'text-text-muted line-through'}>{v.name}</span> },
    { key: 'isActive', header: 'Status', render: (v) => <Badge variant={v.isActive ? 'success' : 'neutral'}>{v.isActive ? 'Aktif' : 'Nonaktif'}</Badge> },
    {
      key: 'actions', header: 'Aksi',
      render: (v) => (
        <div className="flex gap-1">
          <button onClick={() => { setEditing(v); setFormError(''); setFormOpen(true) }} aria-label="Ubah" title="Ubah"
            className="rounded-lg border border-border p-1.5 text-text hover:bg-background"><Pencil size={15} /></button>
          <button onClick={() => toggle(v)} aria-label={v.isActive ? 'Nonaktifkan' : 'Aktifkan'} title={v.isActive ? 'Nonaktifkan' : 'Aktifkan'}
            className="rounded-lg border border-border p-1.5 text-text hover:bg-background"><Power size={15} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-text-muted">Daftar ini muncul di form jadwal imunisasi puskesmas.</p>
        <Button icon={Plus} size="sm" onClick={() => { setEditing(null); setFormError(''); setFormOpen(true) }}>Tambah</Button>
      </div>
      <Err>{error}</Err>
      {loading ? <Loading /> : <Table columns={columns} data={items} emptyText="Belum ada jenis vaksin." />}

      <Modal open={formOpen} onClose={close} title={editing ? 'Ubah Jenis Vaksin' : 'Tambah Jenis Vaksin'}>
        <Err>{formError}</Err>
        <div className={formError ? 'mt-4' : ''}>
          <VaccineForm key={editing?.id ?? 'new'} onSubmit={submit} onCancel={close} defaultValues={editing} />
        </div>
      </Modal>
    </div>
  )
}

/* ---------------- Halaman ---------------- */
export default function ManageContent() {
  const [tab, setTab] = useState('info')

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-primary">Kelola Konten</h1>
        <p className="text-sm text-text-muted">Atur informasi, daftar milestone, dan jenis imunisasi.</p>
      </div>

      <div className="flex gap-1 border-b border-border">
        {TABS.map(([k, label, Icon]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition ${
              tab === k ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text'
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab === 'info' && <InfoTab />}
      {tab === 'milestone' && <MilestoneTab />}
      {tab === 'vaccine' && <VaccineTab />}
    </div>
  )
}