import {
  Home, Activity, Baby, Syringe, Users, Building2,
  FileText, Megaphone, UserRound, Newspaper
} from 'lucide-react'

export const menuByRole = {
  user: [
    { label: 'Beranda', shortLabel: 'Beranda', path: '/user', icon: Home, end: true },
    { label: 'Pertumbuhan', shortLabel: 'Tumbuh', path: '/user/growth', icon: Activity },
    { label: 'Milestone', shortLabel: 'Milestone', path: '/user/milestone', icon: Baby },
    { label: 'Imunisasi', shortLabel: 'Imunisasi', path: '/user/immunization', icon: Syringe },
    { label: 'Informasi', shortLabel: 'Info', path: '/user/information', icon: Newspaper },
    { label: 'Profil Anak', path: '/user/child', icon: UserRound, desktopOnly: true },
  ],
  puskesmas: [
    { label: 'Beranda', shortLabel: 'Beranda', path: '/puskesmas', icon: Home, end: true },
    { label: 'Pantau Pertumbuhan', shortLabel: 'Pantau', path: '/puskesmas/monitoring', icon: Activity },
    { label: 'Kelola Imunisasi', shortLabel: 'Imunisasi', path: '/puskesmas/immunization', icon: Syringe },
    { label: 'Informasi', shortLabel: 'Info', path: '/puskesmas/information', icon: Megaphone },
  ],
  admin: [
    { label: 'Beranda', shortLabel: 'Beranda', path: '/admin', icon: Home, end: true },
    { label: 'Kelola User', shortLabel: 'User', path: '/admin/users', icon: Users },
    { label: 'Kelola Puskesmas', shortLabel: 'Puskesmas', path: '/admin/puskesmas', icon: Building2 },
    { label: 'Kelola Konten', shortLabel: 'Konten', path: '/admin/content', icon: FileText },
  ],
}