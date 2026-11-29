// ---------- Role ----------
export const ROLES = {
  USER: 'user',
  PUSKESMAS: 'puskesmas',
  ADMIN: 'admin',
}

// ---------- Status stunting (TB/U) ----------
// Kategori menurut Permenkes No. 2 Tahun 2020.
// Key harus sama dengan nilai `status` dari API back-end.
export const STUNTING_STATUS = {
  sangat_pendek: { label: 'Sangat Pendek', variant: 'danger' },
  pendek: { label: 'Pendek', variant: 'warning' },
  normal: { label: 'Normal', variant: 'success' },
  tinggi: { label: 'Tinggi', variant: 'info' },
}

// ---------- Jenis kelamin ----------
export const GENDER = {
  L: 'Laki-laki',
  P: 'Perempuan',
}

// ---------- Beranda per role (dipakai redirect setelah login) ----------
export const ROLE_HOME = {
  [ROLES.USER]: '/user',
  [ROLES.PUSKESMAS]: '/puskesmas',
  [ROLES.ADMIN]: '/admin',
}

// ---------- Key localStorage ----------
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
}

// ---------- Badge milestone ----------
export const MILESTONE_BADGE = 'milestone' // dipakai sebagai <Badge variant="milestone">

// ---------- Kategori informasi ----------
export const INFO_CATEGORIES = {
  gizi: { label: 'Gizi', variant: 'success' },
  asi: { label: 'ASI & MPASI', variant: 'info' },
  kebersihan: { label: 'Kebersihan', variant: 'neutral' },
  imunisasi: { label: 'Imunisasi', variant: 'milestone' },
  pengumuman: { label: 'Pengumuman', variant: 'warning' },
}