// import api from './api'
import { ageAtDate, estimateStunting } from '../utils/stuntingCalculator'

const USE_MOCK = true
const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms))
const key = (childId) => `growth_${childId}`

function readMock(childId) {
  const saved = localStorage.getItem(key(childId))
  return saved ? JSON.parse(saved) : []
}

export async function getGrowthHistory(childId) {
  if (!USE_MOCK) {
    const res = await api.get(`/children/${childId}/growth`)
    return res.data // diharapkan: [{ id, date, height, weight, ageMonths, zScore, status }]
  }
  return readMock(childId)
}

export async function getLatestGrowth(childId) {
  const list = await getGrowthHistory(childId)
  return list.length ? list[list.length - 1] : null
}

// Mengembalikan data pengukuran lengkap beserta hasil deteksi (zScore, status)
export async function addGrowth(child, data) {
  if (!USE_MOCK) {
    const res = await api.post(`/children/${child.id}/growth`, data)
    return res.data
  }

  await delay()
  const ageMonths = ageAtDate(child.birthDate, data.date)
  const { zScore, status } = estimateStunting({
    gender: child.gender,
    ageMonths,
    height: data.height,
  })

  const record = { id: Date.now(), ...data, ageMonths, zScore, status }
  const list = [...readMock(child.id), record].sort((a, b) => new Date(a.date) - new Date(b.date))
  localStorage.setItem(key(child.id), JSON.stringify(list))
  return record
}