import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Mars, Venus, CalendarDays, Weight, Ruler, Check } from 'lucide-react'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import ChildForm from '../../components/child/ChildForm'
import { useChildren } from '../../hooks/useChildren'
import { getLatestGrowth } from '../../services/growthService'
import { calculateAgeMonths, formatAge } from '../../utils/calculateAge'
import { formatDate } from '../../utils/formatDate'
import { GENDER, STUNTING_STATUS } from '../../utils/constants'

export default function ChildProfile() {
  const { childList, selectedChild, selectChild, addChild, updateChild, deleteChild } = useChildren()

  const [latest, setLatest] = useState({}) // { [childId]: record | null }
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')

  useEffect(() => {
    let cancelled = false
    Promise.all(childList.map(async (c) => [c.id, await getLatestGrowth(c.id)])).then((rows) => {
      if (!cancelled) setLatest(Object.fromEntries(rows))
    })
    return () => { cancelled = true }
  }, [childList])

  const openCreate = () => { setEditing(null); setFormError(''); setFormOpen(true) }
  const openEdit = (c) => { setEditing(c); setFormError(''); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditing(null) }

  const handleSubmit = async (data) => {
    setFormError('')
    try {
      if (editing) await updateChild(editing.id, data)
      else await addChild(data)
      closeForm()
    } catch (err) {
      setFormError(err.response?.data?.message || err.message || 'Gagal menyimpan data anak.')
    }
  }

  const confirmDelete = async () => {
    setDeleting(true)
    setError('')
    try {
      await deleteChild(toDelete.id)
      setToDelete(null)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Gagal menghapus data anak.')
      setToDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  const onlyOne = childList.length <= 1

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-primary">Profil Anak</h1>
          <p className="text-sm text-text-muted">{childList.length} anak terdaftar di akun Anda.</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Tambah Anak</Button>
      </div>

      {error && (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">{error}</div>
      )}

      <div className="space-y-3">
        {childList.map((c) => {
          const age = formatAge(calculateAgeMonths(c.birthDate))
          const record = latest[c.id]
          const status = record?.status ? STUNTING_STATUS[record.status] : null
          const isSelected = selectedChild?.id === c.id
          const GenderIcon = c.gender === 'L' ? Mars : Venus

          return (
            <div
              key={c.id}
              className={`rounded-2xl border bg-surface p-4 ${isSelected ? 'border-primary' : 'border-border'}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                    c.gender === 'L' ? 'bg-info/10 text-info' : 'bg-milestone/10 text-milestone'
                  }`}
                >
                  {c.name.charAt(0).toUpperCase()}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-text">{c.name}</h3>
                    {isSelected && <Badge variant="success">Sedang dipantau</Badge>}
                    {status && <Badge variant={status.variant}>{status.label}</Badge>}
                  </div>

                  <ul className="mt-2 space-y-1 text-sm text-text-muted">
                    <li className="flex items-center gap-2">
                      <GenderIcon size={14} className="shrink-0" /> {GENDER[c.gender]} · {age}
                    </li>
                    <li className="flex items-center gap-2">
                      <CalendarDays size={14} className="shrink-0" />
                      Lahir {formatDate(c.birthDate, { weekday: undefined })}
                    </li>
                    {(c.birthWeight || c.birthHeight) && (
                      <li className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        {c.birthWeight && (
                          <span className="flex items-center gap-2"><Weight size={14} /> {c.birthWeight} kg</span>
                        )}
                        {c.birthHeight && (
                          <span className="flex items-center gap-2"><Ruler size={14} /> {c.birthHeight} cm</span>
                        )}
                        <span className="text-xs">(saat lahir)</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                {!isSelected && (
                  <button
                    onClick={() => selectChild(c.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-primary/40 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary-light"
                  >
                    <Check size={14} /> Pantau anak ini
                  </button>
                )}
                <button
                  onClick={() => openEdit(c)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-text hover:bg-background"
                >
                  <Pencil size={14} /> Ubah
                </button>
                <button
                  onClick={() => setToDelete(c)}
                  disabled={onlyOne}
                  title={onlyOne ? 'Minimal satu anak harus terdaftar' : undefined}
                  className="inline-flex items-center gap-1 rounded-lg border border-danger/30 px-3 py-1.5 text-xs text-danger hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {onlyOne && (
        <p className="text-xs text-text-muted">
          Data anak tidak dapat dihapus selama hanya ada satu anak di akun. Tambahkan anak lain bila perlu, atau hubungi puskesmas.
        </p>
      )}

      {/* Form tambah / ubah */}
      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Ubah Data Anak' : 'Tambah Anak'}>
        {formError && (
          <p className="mb-4 rounded-lg border border-danger/30 bg-danger/10 p-2 text-sm text-danger">{formError}</p>
        )}
        <ChildForm
          bare
          key={editing?.id ?? 'new'}
          defaultValues={editing}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      </Modal>

      {/* Konfirmasi hapus */}
      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title="Hapus data anak?"
        footer={
          <>
            <Button variant="outline" onClick={() => setToDelete(null)}>Batal</Button>
            <Button variant="danger" loading={deleting} onClick={confirmDelete}>Hapus</Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">
          Data <span className="font-medium text-text">{toDelete?.name}</span> beserta riwayat pertumbuhan dan
          milestone-nya akan dihapus dan <b>tidak dapat dikembalikan</b>.
        </p>
      </Modal>
    </div>
  )
}