// import api from './api'

const USE_MOCK = true

// Data mock disimpan per anak. Halaman Growth nanti menulis ke key yang sama.
export async function getLatestGrowth(childId) {
  if (!USE_MOCK) {
    const res = await api.get(`/children/${childId}/growth/latest`)
    return res.data // diharapkan: { date, height, weight, status } atau null
  }
  const saved = localStorage.getItem(`growth_${childId}`)
  const list = saved ? JSON.parse(saved) : []
  return list.length ? list[list.length - 1] : null
}