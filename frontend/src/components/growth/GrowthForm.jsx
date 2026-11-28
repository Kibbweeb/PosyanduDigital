import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Button from '../common/Button'

export default function GrowthForm({ onSubmit, minDate, childName }) {
  const today = new Date().toISOString().split('T')[0]

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { date: today } })

  const submit = async (data) => {
    await onSubmit({
      date: data.date,
      weight: Number(data.weight),
      height: Number(data.height),
    })
    reset({ date: today, weight: '', height: '' })
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
      {childName && (
        <p className="text-sm text-text-muted">
          Pengukuran untuk <span className="font-medium text-text">{childName}</span>
        </p>
      )}

      <Input
        label="Tanggal Pengukuran"
        type="date"
        min={minDate}
        max={today}
        {...register('date', {
          required: 'Tanggal wajib diisi',
          validate: (v) =>
            (!minDate || v >= minDate) && v <= today
              ? true
              : 'Tanggal harus setelah tanggal lahir dan tidak di masa depan',
        })}
        error={errors.date?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Berat Badan (kg)"
          type="number"
          step="0.1"
          inputMode="decimal"
          {...register('weight', {
            required: 'Wajib diisi',
            min: { value: 1, message: 'Minimal 1 kg' },
            max: { value: 40, message: 'Maksimal 40 kg' },
          })}
          error={errors.weight?.message}
        />
        <Input
          label="Tinggi/Panjang (cm)"
          type="number"
          step="0.1"
          inputMode="decimal"
          {...register('height', {
            required: 'Wajib diisi',
            min: { value: 30, message: 'Minimal 30 cm' },
            max: { value: 130, message: 'Maksimal 130 cm' },
          })}
          error={errors.height?.message}
        />
      </div>

      <p className="text-xs text-text-muted">
        Anak di bawah 2 tahun diukur berbaring (panjang badan), di atas 2 tahun diukur berdiri (tinggi badan).
      </p>

      <Button type="submit" fullWidth loading={isSubmitting}>
        Simpan & Cek Stunting
      </Button>
    </form>
  )
}