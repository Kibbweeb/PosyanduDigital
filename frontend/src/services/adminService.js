// import api from './api'
import { calculateAgeMonths } from '../utils/calculateAge'
import { getPuskesmasList } from './authService'

const USE_MOCK = true

const readJSON = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))

export async function getAdminSummary() {
  if (!USE_MOCK) {
    const res = await api.get('/admin/dashboard')
    return res.data
  }

  const users = readJSON('mock_users', [])
  const puskesmasList = await getPuskesmasList()
  const information = readJSON('mock_information', [])
  const schedules = readJSON('mock_immunizations', [])

  const roleCount = { user: 0, puskesmas: 0, admin: 0 }
  users.forEach((u) => { if (roleCount[u.role] !== undefined) roleCount[u.role] += 1 })

  // Anak dikelompokkan lewat orang tua -> puskesmas pilihan
  const byPuskesmas = {}
  puskesmasList.forEach((p) => {
    byPuskesmas[p.id] = { id: p.id, name: p.name, parents: 0, children: 0, measured: 0, stunting: 0 }
  })

  let totalChildren = 0
  let measured = 0
  let stunting = 0
  const counts = { sangat_pendek: 0, pendek: 0, normal: 0, tinggi: 0 }

  users
    .filter((u) => u.role === 'user')
    .forEach((u) => {
      const children = readJSON(`children_${u.name}`, [])
      const row = byPuskesmas[Number(u.puskesmas) || Number(u.puskesmasId)]
      if (row) row.parents += 1

      children.forEach((c) => {
        totalChildren += 1
        if (row) row.children += 1

        const history = readJSON(`growth_${c.id}`, [])
        const latest = history[history.length - 1]
        if (!latest) return

        measured += 1
        if (counts[latest.status] !== undefined) counts[latest.status] += 1
        if (row) row.measured += 1
        if (latest.status === 'pendek' || latest.status === 'sangat_pendek') {
          stunting += 1
          if (row) row.stunting += 1
        }
      })
    })

  const perPuskesmas = Object.values(byPuskesmas).map((p) => ({
    ...p,
    prevalence: p.measured ? Math.round((p.stunting / p.measured) * 1000) / 10 : 0,
  }))

  // Aktivitas terbaru dari informasi dan jadwal imunisasi
  const activity = [
    ...information.map((i) => ({
      id: `info-${i.id}`,
      type: 'info',
      text: `Informasi "${i.title}" diterbitkan`,
      by: i.author,
      at: i.createdAt,
    })),
    ...schedules.map((s) => ({
      id: `imun-${s.id}`,
      type: 'imunisasi',
      text: `Jadwal ${s.title} di ${s.location}`,
      by: 'Puskesmas',
      at: `${s.date}T${s.time || '00:00'}:00`,
    })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 6)

  return {
    roleCount,
    totalUsers: users.length,
    totalPuskesmas: puskesmasList.length,
    totalChildren,
    measured,
    stunting,
    prevalence: measured ? Math.round((stunting / measured) * 1000) / 10 : 0,
    counts,
    perPuskesmas,
    activity,
    information: information.length,
    schedules: schedules.length,
  }
}