// import api from './api'
import { todayISO } from '../utils/formatDate'

const USE_MOCK = true
const KEY = 'mock_immunizations'

const read = () => JSON.parse(localStorage.getItem(KEY) || '[]')
const write = (list) => localStorage.setItem(KEY, JSON.stringify(list))
const sortByDate = (list) =>
  [...list].sort((a, b) => `${a.date} ${a.time || ''}`.localeCompare(`${b.date} ${b.time || ''}`))

// Semua jadwal, urut tanggal
export async function getImmunizations() {
  if (!USE_MOCK) {
    const res = await api.get('/immunizations')
    return res.data // [{ id, title, date, time, location, targetAge, note }]
  }
  return sortByDate(read())
}

// Dipakai Dashboard
export async function getUpcomingImmunizations() {
  const list = await getImmunizations()
  return list.filter((i) => i.date >= todayISO())
}

export async function createImmunization(data) {
  if (!USE_MOCK) return (await api.post('/immunizations', data)).data
  const item = { id: Date.now(), ...data }
  write([...read(), item])
  return item
}

export async function updateImmunization(id, data) {
  if (!USE_MOCK) return (await api.put(`/immunizations/${id}`, data)).data
  write(read().map((i) => (i.id === id ? { ...i, ...data } : i)))
}

export async function deleteImmunization(id) {
  if (!USE_MOCK) return api.delete(`/immunizations/${id}`)
  write(read().filter((i) => i.id !== id))
}

// Cek apakah ada jadwal lain di tanggal, jam, dan lokasi yang sama
export function findConflict(list, data, ignoreId = null) {
  return (
    list.find(
      (i) =>
        i.id !== ignoreId &&
        i.date === data.date &&
        (i.time || '') === (data.time || '') &&
        i.location.trim().toLowerCase() === data.location.trim().toLowerCase(),
    ) || null
  )
}