import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'
import { getActivePuskesmas } from '../../services/puskesmasAdminService'

export default function UserForm({ onSubmit, onCancel, defaultValues, isSelf = false }) {
  const editing = Boolean(defaultValues)
  const [puskesmas, setPuskesmas] = useState([])

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: defaultValues || { role: 'puskesmas' } })

  useEffect(() => {
    getActivePuskesmas().then(setPuskesmas).catch(() => setPuskesmas([]))
  }, [])

  const role = watch('role')
  const roleLocked = isSelf || defaultValues?.role === 'user'
  const needsPuskesmas = role === 'puskesmas' || role === 'user'

  const submit = (data) =>
    onSubmit({ ...data, puskesmasId: needsPuskesmas ? data.puskesmasId : '' })

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
      <Input
        label="Nama"
        {...register('name', { required: 'Nama wajib diisi', minLength: { value: 3, message: 'Minimal 3 karakter' } })}
        error={errors.name?.message}
      />

      <Input
        label="Email"
        type="email"
        {...register('email', {
          required: 'Email wajib diisi',
          pattern: { value: /^\S+@\S+\.\S+$/, message: 'Format email tidak valid' },
        })}
        error={errors.email?.message}
      />

      <Input
        label="Nomor HP"
        type="tel"
        inputMode="numeric"
        {...register('phone', {
          pattern: { value: /^(\+62|62|0)8[0-9]{8,12}$/, message: 'Nomor HP tidak valid' },
        })}
        error={errors.phone?.message}
      />

      <Input
        label="Role"
        as="select"
        disabled={roleLocked}
        {...register('role', { required: 'Pilih role' })}
        error={errors.role?.message}
      >
        {defaultValues?.role === 'user' && <option value="user">Warga</option>}
        <option value="puskesmas">Petugas Puskesmas</option>
        <option value="admin">Admin</option>
      </Input>
      {isSelf && <p className="-mt-3 text-xs text-text-muted">Role akun Anda sendiri tidak dapat diubah.</p>}

      {needsPuskesmas && (
        <Input
          label="Puskesmas"
          as="select"
          {...register('puskesmasId', { required: 'Pilih puskesmas' })}
          error={errors.puskesmasId?.message}
        >
          <option value="">-- Pilih puskesmas --</option>
          {puskesmas.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </Input>
      )}

      {!editing && (
        <p className="rounded-lg bg-background p-3 text-xs text-text-muted">
          Kata sandi sementara dibuat otomatis dan ditampilkan sekali setelah akun dibuat.
        </p>
      )}

      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" loading={isSubmitting}>
          {editing ? 'Simpan Perubahan' : 'Buat Akun'}
        </Button>
      </div>
    </form>
  )
}