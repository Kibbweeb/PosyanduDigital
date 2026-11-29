import { useForm } from 'react-hook-form'
import PasswordInput from '../common/PasswordInput'
import Button from '../common/Button'
import PasswordStrength from './PasswordStrength'

export default function ChangePasswordForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' } })

  const newPassword = watch('newPassword')

  const submit = async ({ currentPassword, newPassword }) => {
    const ok = await onSubmit({ currentPassword, newPassword })
    if (ok) reset()
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
      <PasswordInput
        label="Kata Sandi Saat Ini"
        autoComplete="current-password"
        {...register('currentPassword', { required: 'Kata sandi saat ini wajib diisi' })}
        error={errors.currentPassword?.message}
      />

      <div>
        <PasswordInput
          label="Kata Sandi Baru"
          autoComplete="new-password"
          placeholder="Minimal 8 karakter"
          {...register('newPassword', {
            required: 'Kata sandi baru wajib diisi',
            minLength: { value: 8, message: 'Minimal 8 karakter' },
            validate: (v) => v !== watch('currentPassword') || 'Kata sandi baru harus berbeda dari yang lama',
          })}
          error={errors.newPassword?.message}
        />
        <PasswordStrength value={newPassword} />
      </div>

      <PasswordInput
        label="Ulangi Kata Sandi Baru"
        autoComplete="new-password"
        {...register('confirmPassword', {
          required: 'Konfirmasi wajib diisi',
          validate: (v) => v === watch('newPassword') || 'Kata sandi tidak sama',
        })}
        error={errors.confirmPassword?.message}
      />

      <div className="flex justify-end">
        <Button type="submit" loading={isSubmitting}>Ganti Kata Sandi</Button>
      </div>
    </form>
  )
}