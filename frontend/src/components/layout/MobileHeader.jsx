import { Link } from "react-router-dom";
import { LogOut, HeartPulse, Baby, UserCog } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function MobileHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="md:hidden sticky top-0 z-40 flex items-center justify-between bg-surface border-b border-border px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
          <HeartPulse size={18} />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-primary">Cegah Stunting</p>
          <p className="text-[11px] text-text-muted">{user.name}</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Link
          to={`/${user.role}/profile`}
          aria-label="Profil akun"
          className="rounded-lg p-2 text-text-muted hover:bg-primary-light hover:text-primary"
        >
          <UserCog size={20} />
        </Link>
        {user.role === "user" && (
          <Link
            to="/user/child"
            aria-label="Profil anak"
            className="rounded-lg p-2 text-primary hover:bg-primary-light"
          >
            <Baby size={20} />
          </Link>
        )}
        <button
          onClick={logout}
          aria-label="Keluar"
          className="rounded-lg p-2 text-danger hover:bg-danger/10"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
