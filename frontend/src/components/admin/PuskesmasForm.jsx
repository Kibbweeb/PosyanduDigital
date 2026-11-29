import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'

export default function PuskesmasForm({ onSubmit, onCancel, defaultValues }) {
  const editing = Boolean(defaultValues)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: defaultValues || {} })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Nama Puskesmas"
        placeholder="Contoh: Puskesmas Sukamaju"
        {...register('name', { required: 'Nama wajib diisi', minLength: { value: 5, message: 'Minimal 5 karakter' } })}
        error={errors.name?.message}
      />
      <Input
        label="Wilayah Cakupan"
        placeholder="Contoh: Kelurahan Sukamaju, Kelurahan Mekar"
        {...register('area', { required: 'Wilayah wajib diisi' })}
        error={errors.area?.message}
      />
      <Input
        label="Alamat"
        as="textarea"
        rows={2}
        {...register('address', { required: 'Alamat wajib diisi' })}
        error={errors.address?.message}
      />
      <Input
        label="Nomor Telepon"
        type="tel"
        inputMode="tel"
        placeholder="0311234567"
        {...register('phone', {
          pattern: { value: /^[0-9+\-\s]{6,20}$/, message: 'Nomor telepon tidak valid' },
        })}
        error={errors.phone?.message}
      />

      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" loading={isSubmitting}>
          {editing ? 'Simpan Perubahan' : 'Tambah Puskesmas'}
        </Button>
      </div>
    </form>
  )
}