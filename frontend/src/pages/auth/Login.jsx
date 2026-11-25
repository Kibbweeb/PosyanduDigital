import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const loginAs = (role) => {
    login({ name: `Tes ${role}`, role }, 'dummy-token')
    navigate(`/${role}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm space-y-3">
        <h1 className="text-xl font-bold text-emerald-600 text-center">Login (Mode Tes)</h1>
        <button onClick={() => loginAs('user')} className="w-full py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600">
          Masuk sebagai User
        </button>
        <button onClick={() => loginAs('puskesmas')} className="w-full py-2 rounded-lg bg-sky-500 text-white hover:bg-sky-600">
          Masuk sebagai Puskesmas
        </button>
        <button onClick={() => loginAs('admin')} className="w-full py-2 rounded-lg bg-violet-500 text-white hover:bg-violet-600">
          Masuk sebagai Admin
        </button>
      </div>
    </div>
  )
}