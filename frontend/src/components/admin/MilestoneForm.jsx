import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'
import { CATEGORIES } from '../../utils/milestoneData'

export default function MilestoneForm({ onSubmit, onCancel, defaultValues }) {
  const editing = Boolean(defaultValues)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: defaultValues || { category: '' } })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Milestone"
        placeholder="Contoh: Berdiri tanpa berpegangan"
        {...register('title', {
          required: 'Judul wajib diisi',
          minLength: { value: 5, message: 'Minimal 5 karakter' },
          maxLength: { value: 200, message: 'Maksimal 200 karakter' },
        })}
        error={errors.title?.message}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Usia (bulan)"
          type="number"
          inputMode="numeric"
          {...register('month', {
            required: 'Usia wajib diisi',
            min: { value: 1, message: 'Minimal 1 bulan' },
            max: { value: 60, message: 'Maksimal 60 bulan' },
          })}
          error={errors.month?.message}
        />
        <Input
          label="Kategori"
          as="select"
          {...register('category', { required: 'Pilih kategori' })}
          error={errors.category?.message}
        >
          <option value="">-- Pilih --</option>
          {Object.entries(CATEGORIES).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </Input>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" onClick={onCancel}>Batal</Button>
        <Button type="submit" loading={isSubmitting}>{editing ? 'Simpan Perubahan' : 'Tambah'}</Button>
      </div>
    </form>
  )
}