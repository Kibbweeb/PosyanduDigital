import { NavLink } from "react-router-dom";
import { LogOut, HeartPulse, UserCog } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { menuByRole } from "../../routes/roleRoutes";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const menus = menuByRole[user.role] || [];

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col bg-surface border-r border-border p-4 sticky top-0 h-screen">
      <div className="flex items-center gap-2 mb-8 px-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
          <HeartPulse size={20} />
        </span>
        <div className="leading-tight">
          <h2 className="font-bold text-primary">Cegah Stunting</h2>
          <p className="text-xs text-text-muted capitalize">{user.role}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {menus.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                isActive
                  ? "bg-primary-light text-primary font-medium"
                  : "text-text-muted hover:bg-background hover:text-text"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border pt-4">
        <NavLink
          to={`/${user.role}/profile`}
          className={({ isActive }) =>
            `mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? "bg-primary-light font-medium text-primary"
                : "text-text hover:bg-background"
            }`
          }
        >
          <UserCog size={18} />
          <span className="truncate">{user.name}</span>
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-danger hover:bg-danger/10 rounded-lg"
        >
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </aside>
  );
}
