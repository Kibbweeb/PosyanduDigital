import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'
import { INFO_CATEGORIES } from '../../utils/constants'

export default function InformationForm({ onSubmit, onCancel, defaultValues }) {
  const editing = Boolean(defaultValues)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: defaultValues || { category: '', pinned: false } })

  const length = (watch('content') || '').length

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Judul"
        placeholder="Contoh: Jadwal posyandu bulan Desember"
        {...register('title', {
          required: 'Judul wajib diisi',
          minLength: { value: 5, message: 'Minimal 5 karakter' },
          maxLength: { value: 100, message: 'Maksimal 100 karakter' },
        })}
        error={errors.title?.message}
      />

      <Input
        label="Kategori"
        as="select"
        {...register('category', { required: 'Pilih kategori' })}
        error={errors.category?.message}
      >
        <option value="">-- Pilih --</option>
        {Object.entries(INFO_CATEGORIES).map(([key, { label }]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </Input>

      <div>
        <Input
          label="Isi Informasi"
          as="textarea"
          rows={6}
          placeholder="Tulis informasi untuk warga..."
          {...register('content', {
            required: 'Isi wajib diisi',
            minLength: { value: 20, message: 'Minimal 20 karakter' },
            maxLength: { value: 2000, message: 'Maksimal 2000 karakter' },
          })}
          error={errors.content?.message}
        />
        <p className="mt-1 text-right text-xs text-text-muted">{length}/2000</p>
      </div>

      <label className="flex items-center gap-2 text-sm text-text">
        <input type="checkbox" className="h-4 w-4 accent-primary" {...register('pinned')} />
        Sematkan di bagian atas
      </label>

      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" loading={isSubmitting}>
          {editing ? 'Simpan Perubahan' : 'Terbitkan'}
        </Button>
      </div>
    </form>
  )
}