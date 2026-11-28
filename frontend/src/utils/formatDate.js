const pad = (n) => String(n).padStart(2, '0')

// "2026-11-28" menurut waktu lokal
export function toISODate(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const todayISO = () => toISODate()

export function formatDate(iso, options) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  })
}

// Selisih hari dari hari ini: negatif = sudah lewat
export function daysUntil(iso) {
  const target = new Date(`${iso}T00:00:00`)
  const today = new Date(`${todayISO()}T00:00:00`)
  return Math.round((target - today) / 86400000)
}