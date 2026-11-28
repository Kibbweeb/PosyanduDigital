// import api from './api'

const USE_MOCK = true
const key = (childId) => `milestone_${childId}`

// Mengembalikan objek { [milestoneId]: 'tanggal-dicatat' }
export async function getAchievedMilestones(childId) {
  if (!USE_MOCK) {
    const res = await api.get(`/children/${childId}/milestones`)
    return res.data // diharapkan: { "m3-1": "2026-10-01", ... }
  }
  const saved = localStorage.getItem(key(childId))
  return saved ? JSON.parse(saved) : {}
}

export async function setMilestoneAchieved(childId, milestoneId, achieved) {
  if (!USE_MOCK) {
    await api.put(`/children/${childId}/milestones/${milestoneId}`, { achieved })
    return
  }
  const saved = localStorage.getItem(key(childId))
  const data = saved ? JSON.parse(saved) : {}
  if (achieved) data[milestoneId] = new Date().toISOString().split('T')[0]
  else delete data[milestoneId]
  localStorage.setItem(key(childId), JSON.stringify(data))
}