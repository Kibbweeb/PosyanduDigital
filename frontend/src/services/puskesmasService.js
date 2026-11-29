// import api from './api'
import { calculateAgeMonths } from '../utils/calculateAge'
import { daysUntil } from '../utils/formatDate'

const USE_MOCK = true
const OVERDUE_DAYS = 45 // dianggap perlu diukur ulang bila lebih lama dari ini

const ORDER = { sangat_pendek: 0, pendek: 1 }

// Mock: mengumpulkan semua anak dari semua akun orang tua di localStorage.
// Belum disaring per puskesmas; itu tugas back-end.
export async function getPuskesmasSummary() {
  if (!USE_MOCK) {
    const res = await api.get('/puskesmas/dashboard')
    return res.data
  }

  const children = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (!k.startsWith('children_')) continue
    const parentName = k.slice('children_'.length)
    const list = JSON.parse(localStorage.getItem(k) || '[]')
    list.forEach((c) => children.push({ ...c, parentName }))
  }

  const counts = { sangat_pendek: 0, pendek: 0, normal: 0, tinggi: 0 }
  const attention = []
  let measured = 0

  children.forEach((c) => {
    const history = JSON.parse(localStorage.getItem(`growth_${c.id}`) || '[]')
    const latest = history[history.length - 1]
    const ageMonths = calculateAgeMonths(c.birthDate)

    if (!latest) {
      attention.push({ id: c.id, name: c.name, parentName: c.parentName, ageMonths, status: null, height: null, reason: 'Belum pernah diukur' })
      return
    }

    measured += 1
    if (counts[latest.status] !== undefined) counts[latest.status] += 1

    const sinceDays = -daysUntil(latest.date)
    const isStunted = latest.status === 'pendek' || latest.status === 'sangat_pendek'

    if (isStunted || sinceDays > OVERDUE_DAYS) {
      attention.push({
        id: c.id,
        name: c.name,
        parentName: c.parentName,
        ageMonths,
        status: latest.status,
        height: latest.height,
        reason: isStunted
          ? sinceDays > OVERDUE_DAYS
            ? `Berisiko stunting, terakhir diukur ${sinceDays} hari lalu`
            : 'Tinggi badan di bawah standar usia'
          : `Terakhir diukur ${sinceDays} hari lalu`,
      })
    }
  })

  attention.sort((a, b) => (ORDER[a.status] ?? 2) - (ORDER[b.status] ?? 2))

  const stuntingCases = counts.sangat_pendek + counts.pendek
  return {
    totalChildren: children.length,
    totalParents: new Set(children.map((c) => c.parentName)).size,
    measured,
    notMeasured: children.length - measured,
    counts,
    stuntingCases,
    prevalence: measured ? Math.round((stuntingCases / measured) * 1000) / 10 : 0,
    attention,
  }
}