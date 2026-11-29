import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth()
  const { pathname } = useLocation()

  if (!user) return <Navigate to="/login" replace />
  if (!allowedRoles.includes(user.role)) return <Navigate to={`/${user.role}`} replace />

  // Kata sandi sementara: wajib diganti dulu
  const free = pathname.endsWith('/profile') || pathname.endsWith('/onboarding')
  if (user.mustChangePassword && !free) {
    return <Navigate to={`/${user.role}/profile`} replace />
  }

  return <Outlet />
}