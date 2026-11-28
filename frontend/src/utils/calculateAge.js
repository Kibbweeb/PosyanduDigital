export function calculateAgeMonths(birthDate) {
  const lahir = new Date(birthDate)
  const now = new Date()
  let bulan = (now.getFullYear() - lahir.getFullYear()) * 12 + (now.getMonth() - lahir.getMonth())
  if (now.getDate() < lahir.getDate()) bulan -= 1
  return Math.max(bulan, 0)
}

export function formatAge(months) {
  const tahun = Math.floor(months / 12)
  const sisa = months % 12
  if (tahun === 0) return `${sisa} bulan`
  if (sisa === 0) return `${tahun} tahun`
  return `${tahun} tahun ${sisa} bulan`
}