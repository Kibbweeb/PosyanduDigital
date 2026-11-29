import { useEffect, useMemo, useState, useCallback } from 'react'
import { Plus, Search, Pencil, Power, KeyRound, Copy, Check } from 'lucide-react'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Table from '../../components/common/Table'
import Loading from '../../components/common/Loading'
import UserForm from '../../components/admin/UserForm'
import { useAuth } from '../../hooks/useAuth'
import { getUsers, createUser, updateUser, resetPassword } from '../../services/userAdminService'
import { getPuskesmasAdminList } from '../../services/puskesmasAdminService'

const ROLE_LABEL = {
  user: { label: 'Warga', variant: 'success' },
  puskesmas: { label: 'Puskesmas', variant: 'info' },
  admin: { label: 'Admin', variant: 'milestone' },
}

const ROLE_FILTERS = [['all', 'Semua'], ['user', 'Warga'], ['puskesmas', 'Puskesmas'], ['admin', 'Admin']]
const PAGE_SIZE = 10

export default function ManageUsers() {
  const { user: me } = useAuth()
  const [users, setUsers] = useState([])
  const [puskesmas, setPuskesmas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('all')
  const [status, setStatus] = useState('all')
  const [limit, setLimit] = useState(PAGE_SIZE)

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [formError, setFormError] = useState('')
  const [confirm, setConfirm] = useState(null) // { type: 'toggle' | 'reset', user }
  const [busy, setBusy] = useState(false)
  const [tempPassword, setTempPassword] = useState(null) // { name, email, password }
  const [copied, setCopied] = useState(false)

  const load = useCallback(async () => {
    try {
      const [u, p] = await Promise.all([getUsers(), getPuskesmasAdminList()])
      setUsers(u)
      setPuskesmas(p)
    } catch {
      setError('Gagal memuat data user.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const puskesmasName = useCallback(
    (id) => puskesmas.find((p) => String(p.id) === String(id))?.name || '-',
    [puskesmas],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users.filter((u) => {
      if (role !== 'all' && u.role !== role) return false
      if (status === 'active' && u.isActive === false) return false
      if (status === 'inactive' && u.isActive !== false) return false
      return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    })
  }, [users, query, role, status])

  const shown = filtered.slice(0, limit)
  const isSelf = (u) => String(u.id) === String(me.id) || u.email === me.email

  const openCreate = () => { setEditing(null); setFormError(''); setFormOpen(true) }
  const openEdit = (u) => { setEditing(u); setFormError(''); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditing(null) }

  const handleSubmit = async (data) => {
    setFormError('')
    try {
      if (editing) {
        await updateUser(editing.id, data)
      } else {
        const { user: created, tempPassword: pw } = await createUser(data)
        setTempPassword({ name: created.name, email: created.email, password: pw })
      }
      closeForm()
      await load()
    } catch (err) {
      setFormError(err.response?.data?.message || err.message || 'Gagal menyimpan.')
    }
  }

  const runConfirm = async () => {
    setBusy(true)
    setError('')
    try {
      const u = confirm.user
      if (confirm.type === 'toggle') {
        await updateUser(u.id, { isActive: u.isActive === false })
      } else {
        const { tempPassword: pw } = await resetPassword(u.id)
        setTempPassword({ name: u.name, email: u.email, password: pw })
      }
      setConfirm(null)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Aksi gagal.')
      setConfirm(null)
    } finally {
      setBusy(false)
    }
  }

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(tempPassword.password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard tidak tersedia, password tetap terlihat di layar */
    }
  }

  const columns = [
    {
      key: 'name',
      header: 'Pengguna',
      render: (u) => (
        <div>
          <p className="font-medium text-text">
            {u.name} {isSelf(u) && <span className="text-xs text-text-muted">(Anda)</span>}
          </p>
          <p className="text-xs text-text-muted">{u.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (u) => <Badge variant={ROLE_LABEL[u.role]?.variant}>{ROLE_LABEL[u.role]?.label || u.role}</Badge>,
    },
    {
      key: 'puskesmasId',
      header: 'Puskesmas',
      render: (u) => (u.role === 'admin' ? '-' : puskesmasName(u.puskesmasId)),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (u) => (
        <Badge variant={u.isActive === false ? 'neutral' : 'success'}>
          {u.isActive === false ? 'Nonaktif' : 'Aktif'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Aksi',
      render: (u) => (
        <div className="flex gap-1">
          <button
            onClick={() => openEdit(u)}
            aria-label={`Ubah ${u.name}`}
            title="Ubah"
            className="rounded-lg border border-border p-1.5 text-text hover:bg-background"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => setConfirm({ type: 'reset', user: u })}
            aria-label={`Reset kata sandi ${u.name}`}
            title="Reset kata sandi"
            className="rounded-lg border border-border p-1.5 text-text hover:bg-background"
          >
            <KeyRound size={15} />
          </button>
          <button
            onClick={() => setConfirm({ type: 'toggle', user: u })}
            disabled={isSelf(u)}
            aria-label={`${u.isActive === false ? 'Aktifkan' : 'Nonaktifkan'} ${u.name}`}
            title={isSelf(u) ? 'Tidak bisa menonaktifkan akun sendiri' : u.isActive === false ? 'Aktifkan' : 'Nonaktifkan'}
            className="rounded-lg border border-danger/30 p-1.5 text-danger hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Power size={15} />
          </button>
        </div>
      ),
    },
  ]

  const resetFilterPage = (fn) => (v) => { fn(v); setLimit(PAGE_SIZE) }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-primary">Kelola User</h1>
          <p className="text-sm text-text-muted">{users.length} akun terdaftar.</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Buat Akun</Button>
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
            onChange={(e) => resetFilterPage(setQuery)(e.target.value)}
            placeholder="Cari nama atau email..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {ROLE_FILTERS.map(([k, label]) => (
              <button
                key={k}
                onClick={() => resetFilterPage(setRole)(k)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-sm transition ${
                  role === k
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-surface text-text-muted hover:bg-primary-light'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <select
            value={status}
            onChange={(e) => resetFilterPage(setStatus)(e.target.value)}
            aria-label="Filter status"
            className="w-full rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-text outline-none focus:border-primary sm:w-auto"
          >
            <option value="all">Semua status</option>
            <option value="active">Aktif</option>
            <option value="inactive">Nonaktif</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : (
        <>
          <Table columns={columns} data={shown} emptyText="Tidak ada akun yang cocok." />
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-text-muted">Menampilkan {shown.length} dari {filtered.length} akun</p>
            {filtered.length > shown.length && (
              <Button variant="outline" size="sm" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
                Tampilkan lebih banyak
              </Button>
            )}
          </div>
        </>
      )}

      {/* Form buat / ubah */}
      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Ubah Akun' : 'Buat Akun'}>
        {formError && (
          <p className="mb-4 rounded-lg border border-danger/30 bg-danger/10 p-2 text-sm text-danger">{formError}</p>
        )}
        <UserForm
          key={editing?.id ?? 'new'}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          defaultValues={editing}
          isSelf={editing ? isSelf(editing) : false}
        />
      </Modal>

      {/* Konfirmasi nonaktifkan / reset */}
      <Modal
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        title={
          confirm?.type === 'reset'
            ? 'Reset kata sandi?'
            : confirm?.user.isActive === false
            ? 'Aktifkan akun?'
            : 'Nonaktifkan akun?'
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirm(null)}>Batal</Button>
            <Button
              variant={confirm?.type === 'toggle' && confirm.user.isActive !== false ? 'danger' : 'primary'}
              loading={busy}
              onClick={runConfirm}
            >
              Ya, lanjutkan
            </Button>
          </>
        }
      >
        <p className="text-sm text-text-muted">
          {confirm?.type === 'reset' ? (
            <>Kata sandi lama <span className="font-medium text-text">{confirm?.user.name}</span> tidak berlaku lagi dan diganti kata sandi sementara.</>
          ) : confirm?.user.isActive === false ? (
            <><span className="font-medium text-text">{confirm?.user.name}</span> dapat login kembali.</>
          ) : (
            <><span className="font-medium text-text">{confirm?.user.name}</span> tidak dapat login sampai diaktifkan lagi. Data anak dan riwayatnya tetap tersimpan.</>
          )}
        </p>
      </Modal>

      {/* Kata sandi sementara (tampil sekali) */}
      <Modal
        open={Boolean(tempPassword)}
        onClose={() => setTempPassword(null)}
        title="Kata sandi sementara"
        footer={<Button onClick={() => setTempPassword(null)}>Selesai</Button>}
      >
        <p className="text-sm text-text-muted">
          Berikan kepada <span className="font-medium text-text">{tempPassword?.name}</span> ({tempPassword?.email}).
          Kata sandi ini <b>hanya tampil sekali</b> dan tidak dapat dilihat lagi setelah jendela ditutup.
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-border bg-background p-3">
          <code className="select-all text-base font-semibold tracking-wider text-text">{tempPassword?.password}</code>
          <button
            onClick={copyPassword}
            aria-label="Salin kata sandi"
            className="rounded-lg border border-border p-2 text-text hover:bg-surface"
          >
            {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
          </button>
        </div>
        <p className="mt-3 text-xs text-text-muted">Sarankan pengguna segera menggantinya setelah login.</p>
      </Modal>
    </div>
  )
}