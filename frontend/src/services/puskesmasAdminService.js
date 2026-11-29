// import api from './api'

const USE_MOCK = true
const KEY = 'mock_puskesmas'
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

const seed = [
  { id: 1, name: 'Puskesmas Contoh 1', area: 'Kelurahan Contoh A', address: 'Jl. Raya No. 1', phone: '0311234567', isActive: true },
  { id: 2, name: 'Puskesmas Contoh 2', area: 'Kelurahan Contoh B', address: 'Jl. Melati No. 5', phone: '0317654321', isActive: true },
  { id: 3, name: 'Puskesmas Contoh 3', area: 'Kelurahan Contoh C', address: 'Jl. Mawar No. 9', phone: '0311112222', isActive: true },
]

function read() {
  const saved = localStorage.getItem(KEY)
  if (saved) return JSON.parse(saved)
  localStorage.setItem(KEY, JSON.stringify(seed))
  return seed
}
const write = (list) => localStorage.setItem(KEY, JSON.stringify(list))

// Jumlah warga per puskesmas (mock: dihitung dari mock_users)
function residentCounts() {
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]')
  const map = {}
  users
    .filter((u) => u.role === 'user')
    .forEach((u) => {
      const id = Number(u.puskesmasId)
      const children = JSON.parse(localStorage.getItem(`children_${u.name}`) || '[]').length
      map[id] ||= { parents: 0, children: 0 }
      map[id].parents += 1
      map[id].children += children
    })
  return map
}

export async function getPuskesmasAdminList() {
  if (!USE_MOCK) return (await api.get('/admin/puskesmas')).data
  await delay()
  const counts = residentCounts()
  return read().map((p) => ({
    ...p,
    parents: counts[p.id]?.parents || 0,
    children: counts[p.id]?.children || 0,
  }))
}

// Hanya yang aktif, untuk dropdown Register
export async function getActivePuskesmas() {
  if (!USE_MOCK) return (await api.get('/puskesmas')).data
  return read().filter((p) => p.isActive).map(({ id, name }) => ({ id, name }))
}

export async function createPuskesmas(data) {
  if (!USE_MOCK) return (await api.post('/admin/puskesmas', data)).data
  await delay()
  const item = { id: Date.now(), isActive: true, ...data }
  write([...read(), item])
  return item
}

export async function updatePuskesmas(id, data) {
  if (!USE_MOCK) return (await api.put(`/admin/puskesmas/${id}`, data)).data
  await delay()
  write(read().map((p) => (p.id === id ? { ...p, ...data } : p)))
}

export async function deletePuskesmas(id) {
  if (!USE_MOCK) return api.delete(`/admin/puskesmas/${id}`)
  await delay()
  const counts = residentCounts()
  if (counts[id]?.parents) {
    throw new Error('Puskesmas masih memiliki warga terdaftar. Nonaktifkan saja.')
  }
  write(read().filter((p) => p.id !== id))
}