import { useForm } from 'react-hook-form'
import { Mars, Venus } from 'lucide-react'
import Input from '../common/Input'
import Button from '../common/Button'
import { calculateAgeMonths, formatAge } from '../../utils/calculateAge'
import { todayISO } from '../../utils/formatDate'

const MAX_AGE_MONTHS = 60

function minBirthDate() {
  const d = new Date()
  d.setMonth(d.getMonth() - MAX_AGE_MONTHS)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const GENDERS = [
  { value: 'L', label: 'Laki-laki', icon: Mars },
  { value: 'P', label: 'Perempuan', icon: Venus },
]

export default function ChildForm({ onSubmit, onCancel, defaultValues, bare = false }) {
  const editing = Boolean(defaultValues)
  const today = todayISO()
  const minDate = minBirthDate()

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: defaultValues || { name: '', birthDate: '', gender: '', birthWeight: '', birthHeight: '' },
  })

  const birthDate = watch('birthDate')
  const gender = watch('gender')
  const validDate = birthDate && birthDate >= minDate && birthDate <= today
  const ageText = validDate ? formatAge(calculateAgeMonths(birthDate)) : null

  const submit = async (data) => {
    await onSubmit({
      name: data.name.trim(),
      birthDate: data.birthDate,
      gender: data.gender,
      birthWeight: data.birthWeight === '' ? null : Number(data.birthWeight),
      birthHeight: data.birthHeight === '' ? null : Number(data.birthHeight),
    })
    if (!editing) reset()
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm"
      noValidate
    >
      <Input
        label="Nama Lengkap Anak"
        placeholder="Contoh: Andi Pratama"
        autoComplete="off"
        {...register('name', {
          required: 'Nama wajib diisi',
          validate: (v) => v.trim().length >= 2 || 'Minimal 2 karakter',
          maxLength: { value: 120, message: 'Maksimal 120 karakter' },
        })}
        error={errors.name?.message}
      />

      {/* Jenis kelamin */}
      <fieldset>
        <legend className="mb-1 block text-sm font-medium text-text">Jenis Kelamin</legend>
        <div className="grid grid-cols-2 gap-3">
          {GENDERS.map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition ${
                gender === value
                  ? 'border-primary bg-primary-light font-medium text-primary'
                  : 'border-border bg-surface text-text-muted hover:bg-background'
              }`}
            >
              <input
                type="radio"
                value={value}
                className="sr-only"
                {...register('gender', { required: 'Pilih jenis kelamin' })}
              />
              <Icon size={18} /> {label}
            </label>
          ))}
        </div>
        {errors.gender && <p className="mt-1 text-xs text-danger">{errors.gender.message}</p>}
      </fieldset>

      {/* Tanggal lahir */}
      <div>
        <Input
          label="Tanggal Lahir"
          type="date"
          min={minDate}
          max={today}
          {...register('birthDate', {
            required: 'Tanggal lahir wajib diisi',
            validate: (v) => {
              if (v > today) return 'Tanggal tidak boleh di masa depan'
              if (v < minDate) return 'Aplikasi ini untuk anak di bawah 5 tahun'
              return true
            },
          })}
          error={errors.birthDate?.message}
        />
        {ageText && (
          <p className="mt-1 text-xs text-text-muted">
            Usia anak saat ini: <span className="font-medium text-primary">{ageText}</span>
          </p>
        )}
      </div>

      {/* Data kelahiran (opsional) */}
      <div>
        <p className="mb-2 text-sm font-medium text-text">
          Data Kelahiran <span className="font-normal text-text-muted">(opsional)</span>
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Berat Lahir (kg)"
            type="number"
            step="0.01"
            inputMode="decimal"
            placeholder="Contoh: 3.1"
            {...register('birthWeight', {
              validate: (v) =>
                v === '' || v == null || (Number(v) >= 0.5 && Number(v) <= 6) || 'Isi antara 0,5 dan 6 kg',
            })}
            error={errors.birthWeight?.message}
          />
          <Input
            label="Panjang Lahir (cm)"
            type="number"
            step="0.1"
            inputMode="decimal"
            placeholder="Contoh: 49"
            {...register('birthHeight', {
              validate: (v) =>
                v === '' || v == null || (Number(v) >= 25 && Number(v) <= 65) || 'Isi antara 25 dan 65 cm',
            })}
            error={errors.birthHeight?.message}
          />
        </div>
        <p className="mt-1 text-xs text-text-muted">Bisa dilihat di Buku KIA. Boleh dikosongkan.</p>
      </div>

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button variant="outline" onClick={onCancel}>
            Batal
          </Button>
        )}
        <Button type="submit" loading={isSubmitting} fullWidth={!onCancel}>
          {editing ? 'Simpan Perubahan' : 'Daftarkan Anak'}
        </Button>
      </div>
    </form>
  )
}