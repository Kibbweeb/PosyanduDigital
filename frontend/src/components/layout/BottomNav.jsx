import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { menuByRole } from '../../routes/roleRoutes'

export default function BottomNav() {
  const { user } = useAuth()
  const menus = (menuByRole[user.role] || []).filter((m) => !m.desktopOnly)

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border pb-[env(safe-area-inset-bottom)]">
      <ul className="flex">
        {menus.map(({ shortLabel, label, path, icon: Icon, end }) => (
          <li key={path} className="flex-1">
            <NavLink
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2 text-[11px] transition ${
                  isActive ? 'text-primary font-medium' : 'text-text-muted'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`px-4 py-1 rounded-full transition ${
                      isActive ? 'bg-primary-light' : ''
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span>{shortLabel || label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}