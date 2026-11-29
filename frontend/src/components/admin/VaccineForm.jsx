import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'

export default function VaccineForm({ onSubmit, onCancel, defaultValues }) {
  const editing = Boolean(defaultValues)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: defaultValues || {} })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Nama Vaksin / Imunisasi"
        placeholder="Contoh: Hepatitis B"
        {...register('name', {
          required: 'Nama wajib diisi',
          minLength: { value: 2, message: 'Minimal 2 karakter' },
          maxLength: { value: 100, message: 'Maksimal 100 karakter' },
        })}
        error={errors.name?.message}
      />
      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" loading={isSubmitting}>{editing ? 'Simpan Perubahan' : 'Tambah'}</Button>
      </div>
    </form>
  )
}