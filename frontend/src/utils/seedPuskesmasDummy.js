import { ageAtDate, estimateStunting, getReference } from './stuntingCalculator'
import { toISODate } from './formatDate'

// HANYA UNTUK PENGEMBANGAN. Hapus saat API siap.
const FLAG = 'dummy_puskesmas_v1'

// age = usia anak (bulan), z = z-score TB/U target, ago = berapa hari lalu terakhir diukur
const CHILDREN = [
  { parent: 'Siti Aminah', name: 'Rafi Ahmad', g: 'L', age: 8, z: -0.4, ago: 10 },
  { parent: 'Siti Aminah', name: 'Nayla Putri', g: 'P', age: 30, z: -2.5, ago: 15 },
  { parent: 'Dewi Lestari', name: 'Bima Saputra', g: 'L', age: 15, z: 0.3, ago: 5 },
  { parent: 'Rina Wati', name: 'Kirana Dewi', g: 'P', age: 22, z: -3.4, ago: 20 },
  { parent: 'Agus Salim', name: 'Dimas Aji', g: 'L', age: 36, z: -2.2, ago: 70 },
  { parent: 'Lina Marlina', name: 'Alya Zahra', g: 'P', age: 11, z: -0.9, ago: 8 },
  { parent: 'Yusuf Hakim', name: 'Fajar Nugraha', g: 'L', age: 26, z: 0.1, ago: 90 },
  { parent: 'Maya Sari', name: 'Citra Ayu', g: 'P', age: 5, z: 0.6, ago: 12 },
  { parent: 'Hendra Wijaya', name: 'Galih Pratama', g: 'L', age: 42, z: -1.1, ago: 25 },
  { parent: 'Ani Rahayu', name: 'Tiara Cantika', g: 'P', age: 18, z: -2.1, ago: 30 },
]

function monthsAgo(n) {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth() - n, Math.min(now.getDate(), 28))
}

export function seedPuskesmasDummy({ force = false } = {}) {
  if (!force && localStorage.getItem(FLAG)) return

  const byParent = {}

  CHILDREN.forEach((c, i) => {
    const id = 2000 + i
    const birthDate = toISODate(monthsAgo(c.age))

    const measured = new Date()
    measured.setDate(measured.getDate() - c.ago)
    const date = toISODate(measured)

    const ageMonths = ageAtDate(birthDate, date)
    const { median, sd } = getReference(c.g, ageMonths)
    const height = Math.round((median + c.z * sd) * 10) / 10
    const weight = Math.round((ageMonths <= 12 ? 3.3 + 0.55 * ageMonths : 9.9 + 0.2 * (ageMonths - 12)) * 10) / 10
    const { zScore, status } = estimateStunting({ gender: c.g, ageMonths, height })

    ;(byParent[c.parent] ||= []).push({
      id, name: c.name, gender: c.g, birthDate, birthWeight: 3, birthHeight: 48,
    })
    localStorage.setItem(
      `growth_${id}`,
      JSON.stringify([{ id: id * 100, date, height, weight, ageMonths, zScore, status }]),
    )
  })

  Object.entries(byParent).forEach(([parent, kids]) => {
    localStorage.setItem(`children_${parent}`, JSON.stringify(kids))
  })

  localStorage.setItem(FLAG, '1')
}

export function resetPuskesmasDummy() {
  localStorage.removeItem(FLAG)
  seedPuskesmasDummy({ force: true })
}