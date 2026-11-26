import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { AlertCircle } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Input from '../../components/common/Input'
import PasswordInput from '../../components/common/PasswordInput'
import Button from '../../components/common/Button'
import { useAuth } from '../../hooks/useAuth'
import { loginRequest } from '../../services/authService'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    setServerError('')
    try {
      const { token, user } = await loginRequest(data)
      login(user, token)
      navigate(`/${user.role}`, { replace: true })
    } catch (err) {
      setServerError(err.response?.data?.message || err.message || 'Gagal masuk, coba lagi')
    }
  }

  return (
    <AuthLayout
      title="Masuk"
      subtitle="Masuk untuk memantau tumbuh kembang anak Anda."
      footer={
        <>
          Belum punya akun?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Daftar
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

        <PasswordInput
          label="Kata Sandi"
          placeholder="Masukkan kata sandi"
          autoComplete="current-password"
          {...register('password', { required: 'Kata sandi wajib diisi' })}
          error={errors.password?.message}
        />

        <Button type="submit" fullWidth size="lg" loading={isSubmitting}>
          Masuk
        </Button>
      </form>
    </AuthLayout>
  )
}