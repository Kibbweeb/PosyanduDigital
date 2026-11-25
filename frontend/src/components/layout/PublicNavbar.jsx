import { Link } from 'react-router-dom'
import { HeartPulse } from 'lucide-react'
import Button from '../common/Button'

const links = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Informasi', href: '#informasi' },
]

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <HeartPulse size={20} />
          </span>
          <span className="font-bold text-primary">Cegah Stunting</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary transition">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost" size="sm">Masuk</Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Daftar</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}