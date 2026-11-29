import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'
import { getActivePuskesmas } from '../../services/puskesmasAdminService'

export default function ProfileForm({ user, onSubmit }) {
  const [puskesmas, setPuskesmas] = useState([])
  const isUser = user.role === 'user'
  const showPuskesmas = user.role !== 'admin'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    defaultValues: {
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || '',
      puskesmasId: user.puskesmasId ? String(user.puskesmasId) : '',
    },
  })

  useEffect(() => {
    if (showPuskesmas) getActivePuskesmas().then(setPuskesmas).catch(() => setPuskesmas([]))
  }, [showPuskesmas])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Nama Lengkap"
        autoComplete="name"
        {...register('name', {
          required: 'Nama wajib diisi',
          validate: (v) => v.trim().length >= 3 || 'Minimal 3 karakter',
        })}
        error={errors.name?.message}
      />

      <div>
        <Input label="Email" type="email" disabled {...register('email')} />
        <p className="mt-1 text-xs text-text-muted">Email dipakai untuk login. Hubungi admin bila perlu diubah.</p>
      </div>

      <Input
        label="Nomor HP"
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="08xxxxxxxxxx"
        {...register('phone', {
          required: isUser ? 'Nomor HP wajib diisi' : false,
          pattern: { value: /^(\+62|62|0)8[0-9]{8,12}$/, message: 'Nomor HP tidak valid' },
        })}
        error={errors.phone?.message}
      />

      {isUser && (
        <Input
          label="Alamat"
          as="textarea"
          rows={2}
          {...register('address', { required: 'Alamat wajib diisi' })}
          error={errors.address?.message}
        />
      )}

      {showPuskesmas && (
        <div>
          <Input
            label="Puskesmas"
            as="select"
            disabled={!isUser}
            {...register('puskesmasId', { required: isUser ? 'Pilih puskesmas' : false })}
            error={errors.puskesmasId?.message}
          >
            <option value="">-- Pilih puskesmas --</option>
            {puskesmas.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </Input>
          <p className="mt-1 text-xs text-text-muted">
            {isUser
              ? 'Mengganti puskesmas mengubah siapa yang memantau anak Anda dan jadwal imunisasi yang tampil.'
              : 'Penempatan puskesmas diatur oleh admin.'}
          </p>
        </div>
      )}

      <div className="flex justify-end">
        <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
          Simpan Perubahan
        </Button>
      </div>
    </form>
  )
}
