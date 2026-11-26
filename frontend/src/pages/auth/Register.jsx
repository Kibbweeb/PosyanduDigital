import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { AlertCircle } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Input from '../../components/common/Input'
import PasswordInput from '../../components/common/PasswordInput'
import Button from '../../components/common/Button'
import { registerRequest, getPuskesmasList } from '../../services/authService'

export default function Register() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const [puskesmasList, setPuskesmasList] = useState([])

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()

  useEffect(() => {
    getPuskesmasList().then(setPuskesmasList).catch(() => setPuskesmasList([]))
  }, [])

  const onSubmit = async ({ confirmPassword: _c, ...data }) => {
    setServerError('')
    try {
      await registerRequest(data)
      navigate('/login', { replace: true, state: { registered: true } })
    } catch (err) {
      setServerError(err.response?.data?.message || err.message || 'Gagal mendaftar, coba lagi')
    }
  }

  return (
    <AuthLayout
      title="Buat Akun"
      subtitle="Daftar sebagai orang tua atau wali untuk mulai memantau anak."
      footer={
        <>
          Sudah punya akun?{' '}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Masuk
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {serverError && (
          <div className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {serverError}
          </div>
        )}

        <Input
          label="Nama Lengkap"
          placeholder="Nama orang tua/wali"
          autoComplete="name"
          {...register('name', { required: 'Nama wajib diisi', minLength: { value: 3, message: 'Minimal 3 karakter' } })}
          error={errors.name?.message}
        />

        <Input
          label="Email"
          type="email"
          placeholder="nama@email.com"
          autoComplete="email"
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
          placeholder="08xxxxxxxxxx"
          autoComplete="tel"
          {...register('phone', {
            required: 'Nomor HP wajib diisi',
            pattern: { value: /^(\+62|62|0)8[0-9]{8,12}$/, message: 'Nomor HP tidak valid' },
          })}
          error={errors.phone?.message}
        />

        <Input
          label="Alamat"
          as="textarea"
          rows={2}
          placeholder="Desa/kelurahan, RT/RW"
          {...register('address', { required: 'Alamat wajib diisi' })}
          error={errors.address?.message}
        />

        <Input
          label="Puskesmas Wilayah Anda"
          as="select"
          {...register('puskesmasId', { required: 'Pilih puskesmas' })}
          error={errors.puskesmasId?.message}
        >
          <option value="">-- Pilih puskesmas --</option>
          {puskesmasList.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </Input>

        <PasswordInput
          label="Kata Sandi"
          placeholder="Minimal 8 karakter"
          autoComplete="new-password"
          {...register('password', {
            required: 'Kata sandi wajib diisi',
            minLength: { value: 8, message: 'Minimal 8 karakter' },
          })}
          error={errors.password?.message}
        />

        <PasswordInput
          label="Ulangi Kata Sandi"
          placeholder="Ketik ulang kata sandi"
          autoComplete="new-password"
          {...register('confirmPassword', {
            required: 'Konfirmasi kata sandi wajib diisi',
            validate: (v) => v === watch('password') || 'Kata sandi tidak sama',
          })}
          error={errors.confirmPassword?.message}
        />

        <Button type="submit" fullWidth size="sm" loading={isSubmitting}>
          Daftar
        </Button>
      </form>
    </AuthLayout>
  )
}