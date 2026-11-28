import { ageAtDate, estimateStunting, getReference } from './stuntingCalculator'
import { toISODate } from './formatDate'

// HANYA UNTUK PENGEMBANGAN. Hapus file ini dan pemanggilannya di main.jsx saat API siap.
const FLAG = 'dummy_seeded_v1'

const DUMMY_USER = {
  id: 3,
  name: 'Budi Santoso',
  email: 'user@test.com',
  password: 'user12345',
  phone: '081234567890',
  address: 'Desa Contoh, RT 02/RW 03',
  puskesmasId: '1',
  role: 'user',
}

// Tanggal lahir = N bulan lalu (hari dibatasi maks. 28 agar tidak meluap antar bulan)
function monthsAgo(n) {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth() - n, Math.min(now.getDate(), 28))
}

function addMonths(date, n) {
  return new Date(date.getFullYear(), date.getMonth() + n, date.getDate())
}

function daysFromNow(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return toISODate(d)
}

// Tinggi dibuat dari z-score target, lalu status dihitung ulang oleh estimator
// supaya konsisten dengan yang ditampilkan aplikasi.
function buildGrowth(child, points) {
  const birth = new Date(`${child.birthDate}T00:00:00`)
  return points.map(({ age, z }, i) => {
    const { median, sd } = getReference(child.gender, age)
    const height = Math.round((median + z * sd) * 10) / 10
    const base = age <= 12 ? 3.3 + 0.55 * age : 9.9 + 0.2 * (age - 12)
    const weight = Math.round((base + (child.gender === 'P' ? -0.4 : 0)) * 10) / 10
    const date = toISODate(addMonths(birth, age))
    const ageMonths = ageAtDate(child.birthDate, date)
    const { zScore, status } = estimateStunting({ gender: child.gender, ageMonths, height })
    return { id: child.id * 100 + i, date, height, weight, ageMonths, zScore, status }
  })
}

function buildMilestones(ids, monthsBack = 1) {
  const date = toISODate(monthsAgo(monthsBack))
  return Object.fromEntries(ids.map((id) => [id, date]))
}

export function seedDummyData({ force = false } = {}) {
  if (!force && localStorage.getItem(FLAG)) return

  // 1. Akun user (disisipkan ke mock_users tanpa menghapus akun lain)
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]')
  const rest = users.filter((u) => u.email !== DUMMY_USER.email)
  const defaults = rest.length
    ? []
    : [
        { id: 1, name: 'Admin', email: 'admin@test.com', password: 'admin123', role: 'admin' },
        { id: 2, name: 'Puskesmas Contoh', email: 'puskesmas@test.com', password: 'puskesmas123', role: 'puskesmas' },
      ]
  localStorage.setItem('mock_users', JSON.stringify([...defaults, ...rest, DUMMY_USER]))

  // 2. Dua anak
  const andi = {
    id: 1001,
    name: 'Andi Pratama',
    gender: 'L',
    birthDate: toISODate(monthsAgo(20)),
    birthWeight: 3.2,
    birthHeight: 49,
  }
  const sari = {
    id: 1002,
    name: 'Sari Lestari',
    gender: 'P',
    birthDate: toISODate(monthsAgo(14)),
    birthWeight: 2.6,
    birthHeight: 46,
  }
  localStorage.setItem(`children_${DUMMY_USER.name}`, JSON.stringify([andi, sari]))

  // 3. Pertumbuhan: Andi normal, Sari menurun ke kategori pendek (untuk melihat badge kuning)
  localStorage.setItem(
    `growth_${andi.id}`,
    JSON.stringify(buildGrowth(andi, [
      { age: 6, z: -0.2 }, { age: 9, z: 0.1 }, { age: 12, z: -0.3 },
      { age: 15, z: 0.2 }, { age: 18, z: 0.0 }, { age: 20, z: 0.3 },
    ])),
  )
  localStorage.setItem(
    `growth_${sari.id}`,
    JSON.stringify(buildGrowth(sari, [
      { age: 3, z: -0.8 }, { age: 6, z: -1.3 }, { age: 9, z: -1.8 },
      { age: 12, z: -2.2 }, { age: 14, z: -2.4 },
    ])),
  )

  // 4. Milestone (sengaja ada yang belum tercatat agar peringatan lembut terlihat)
  localStorage.setItem(
    `milestone_${andi.id}`,
    JSON.stringify(buildMilestones([
      'm3-1', 'm3-2', 'm3-3', 'm6-1', 'm6-2', 'm6-3',
      'm9-1', 'm9-2', 'm9-3', 'm12-1', 'm12-2', 'm18-1', 'm18-2',
    ])), // m12-3 belum dicatat
  )
  localStorage.setItem(
    `milestone_${sari.id}`,
    JSON.stringify(buildMilestones(['m3-1', 'm3-2', 'm3-3', 'm6-1', 'm6-2', 'm9-1', 'm9-2', 'm12-1'])),
  )

  // 5. Jadwal imunisasi (hanya jika belum ada jadwal dari puskesmas)
  if (!JSON.parse(localStorage.getItem('mock_immunizations') || '[]').length) {
    localStorage.setItem(
      'mock_immunizations',
      JSON.stringify([
        { id: 1, title: 'Campak-Rubella', date: daysFromNow(-20), time: '09:00', location: 'Posyandu Melati, RW 03', targetAge: 'Bayi 9 bulan', note: '' },
        { id: 2, title: 'DPT-HB-Hib', date: daysFromNow(2), time: '08:30', location: 'Puskesmas Contoh 1', targetAge: 'Bayi 18 bulan', note: 'Bawa buku KIA' },
        { id: 3, title: 'Polio', date: daysFromNow(9), time: '09:00', location: 'Posyandu Mawar, RW 05', targetAge: 'Balita', note: '' },
        { id: 4, title: 'PCV', date: daysFromNow(24), time: '10:00', location: 'Puskesmas Contoh 1', targetAge: 'Bayi 12 bulan', note: 'Datang 15 menit lebih awal' },
      ]),
    )
  }

  localStorage.setItem(FLAG, '1')
}

// Panggil dari Console bila ingin mengembalikan data dummy ke kondisi awal
export function resetDummyData() {
  localStorage.removeItem(FLAG)
  seedDummyData({ force: true })
}