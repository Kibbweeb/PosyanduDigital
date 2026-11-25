import { Navigate, Outlet } from 'react-router-dom'
import { useChildren } from '../hooks/useChildren'

export default function RequireChild() {
  const { childList, loading } = useChildren()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Memuat...
      </div>
    )
  }

  if (childList.length === 0) {
    return <Navigate to="/user/onboarding" replace />
  }

  return <Outlet />
}