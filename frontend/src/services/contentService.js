// import api from './api'
import { milestones as defaultMilestones } from '../utils/milestoneData'

const USE_MOCK = true
const MS_KEY = 'mock_milestones'
const VC_KEY = 'mock_vaccines'

const read = (key, seed) => {
  const saved = localStorage.getItem(key)
  if (saved) return JSON.parse(saved)
  localStorage.setItem(key, JSON.stringify(seed))
  return seed
}
const write = (key, list) => localStorage.setItem(key, JSON.stringify(list))

const msSeed = () => defaultMilestones.map((m) => ({ ...m, isActive: true }))
const vcSeed = () =>
  ['Hepatitis B', 'BCG', 'Polio', 'DPT-HB-Hib', 'Campak-Rubella', 'PCV', 'Rotavirus', 'Lainnya'].map(
    (name, i) => ({ id: i + 1, name, isActive: true }),
  )

const sortMs = (l) => [...l].sort((a, b) => a.month - b.month || a.title.localeCompare(b.title))

// ---------- Milestone ----------
export async function getMilestoneMaster({ onlyActive = false } = {}) {
  if (!USE_MOCK) return (await api.get('/milestones', { params: { active: onlyActive } })).data
  const list = read(MS_KEY, msSeed())
  return sortMs(onlyActive ? list.filter((m) => m.isActive) : list)
}

export async function createMilestone(data) {
  if (!USE_MOCK) return (await api.post('/admin/milestones', data)).data
  const month = Number(data.month)
  const item = { id: `m${month}-${Date.now().toString(36)}`, isActive: true, ...data, month }
  write(MS_KEY, [...read(MS_KEY, msSeed()), item])
  return item
}

export async function updateMilestone(id, data) {
  if (!USE_MOCK) return (await api.put(`/admin/milestones/${id}`, data)).data
  const patch = data.month !== undefined ? { ...data, month: Number(data.month) } : data
  write(MS_KEY, read(MS_KEY, msSeed()).map((m) => (m.id === id ? { ...m, ...patch } : m)))
}

// ---------- Jenis vaksin ----------
export async function getVaccineTypes({ onlyActive = false } = {}) {
  if (!USE_MOCK) return (await api.get('/vaccine-types', { params: { active: onlyActive } })).data
  const list = read(VC_KEY, vcSeed())
  return onlyActive ? list.filter((v) => v.isActive) : list
}

export async function createVaccine(data) {
  if (!USE_MOCK) return (await api.post('/admin/vaccine-types', data)).data
  const list = read(VC_KEY, vcSeed())
  if (list.some((v) => v.name.toLowerCase() === data.name.trim().toLowerCase())) {
    throw new Error('Jenis vaksin sudah ada')
  }
  write(VC_KEY, [...list, { id: Date.now(), isActive: true, name: data.name.trim() }])
}

export async function updateVaccine(id, data) {
  if (!USE_MOCK) return (await api.put(`/admin/vaccine-types/${id}`, data)).data
  const list = read(VC_KEY, vcSeed())
  if (
    data.name &&
    list.some((v) => v.id !== id && v.name.toLowerCase() === data.name.trim().toLowerCase())
  ) {
    throw new Error('Jenis vaksin sudah ada')
  }
  write(VC_KEY, list.map((v) => (v.id === id ? { ...v, ...data } : v)))
}