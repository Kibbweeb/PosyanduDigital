// import api from './api'

const USE_MOCK = true
const KEY = 'mock_information'

const read = () => JSON.parse(localStorage.getItem(KEY) || '[]')
const write = (list) => localStorage.setItem(KEY, JSON.stringify(list))
const newest = (list) => [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

// Terbaru di atas
export async function getInformation() {
  if (!USE_MOCK) {
    const res = await api.get('/information')
    return res.data // [{ id, title, category, content, pinned, createdAt, author }]
  }
  return newest(read()).sort((a, b) => Number(b.pinned) - Number(a.pinned))
}

export async function createInformation(data, author) {
  if (!USE_MOCK) return (await api.post('/information', data)).data
  const item = { id: Date.now(), createdAt: new Date().toISOString(), author, ...data }
  write([...read(), item])
  return item
}

export async function updateInformation(id, data) {
  if (!USE_MOCK) return (await api.put(`/information/${id}`, data)).data
  write(read().map((i) => (i.id === id ? { ...i, ...data } : i)))
}

export async function deleteInformation(id) {
  if (!USE_MOCK) return api.delete(`/information/${id}`)
  write(read().filter((i) => i.id !== id))
}