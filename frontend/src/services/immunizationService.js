// import api from './api'

const USE_MOCK = true

function daysFromNow(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}

// Jadwal dibuat puskesmas. Data di bawah hanya CONTOH untuk pengembangan.
export async function getUpcomingImmunizations() {
  if (!USE_MOCK) {
    const res = await api.get('/immunizations/upcoming')
    return res.data // diharapkan: [{ id, title, date, location, note }]
  }
  return [
    { id: 1, title: 'Imunisasi Campak', date: daysFromNow(5), location: 'Posyandu Melati', note: 'Bawa buku KIA' },
    { id: 2, title: 'Imunisasi DPT-HB-Hib', date: daysFromNow(19), location: 'Puskesmas Contoh 1', note: '' },
  ]
}