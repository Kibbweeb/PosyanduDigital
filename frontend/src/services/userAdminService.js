// import api from './api'

const USE_MOCK = true
const KEY = 'mock_users'
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

const read = () => JSON.parse(localStorage.getItem(KEY) || '[]')
const write = (list) => localStorage.setItem(KEY, JSON.stringify(list))

// Jangan pernah mengirim password ke tampilan
const strip = ({ password: _p, ...rest }) => ({ isActive: true, ...rest })

function randomPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
  return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export async function getUsers() {
  if (!USE_MOCK) return (await api.get('/admin/users')).data
  await delay()
  return read().map(strip)
}

export async function createUser(data) {
  if (!USE_MOCK) return (await api.post('/admin/users', data)).data
  await delay()
  const users = read()
  if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
    throw new Error('Email sudah terdaftar')
  }
  const tempPassword = randomPassword()
  const user = { id: Date.now(), isActive: true, ...data, password: tempPassword, mustChangePassword: true }
  write([...users, user])
  return { user: strip(user), tempPassword }
}

export async function updateUser(id, data) {
  if (!USE_MOCK) return (await api.put(`/admin/users/${id}`, data)).data
  await delay()
  const users = read()
  if (data.email && users.some((u) => u.id !== id && u.email.toLowerCase() === data.email.toLowerCase())) {
    throw new Error('Email sudah dipakai akun lain')
  }
  write(users.map((u) => (u.id === id ? { ...u, ...data } : u)))
}

export async function resetPassword(id) {
  if (!USE_MOCK) return (await api.post(`/admin/users/${id}/reset-password`)).data
  await delay()
  const tempPassword = randomPassword()
  write(read().map((u) => (u.id === id ? { ...u, password: tempPassword, mustChangePassword: true } : u)))
  return { tempPassword }
}