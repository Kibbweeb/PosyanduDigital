// ESTIMASI UNTUK PENGEMBANGAN UI SAJA (mode mock).
// Nilai median/SD adalah pendekatan dari kurva TB/U WHO, bukan tabel resmi.
// Hasil resmi harus dihitung back-end memakai tabel WHO/Permenkes No. 2 Tahun 2020.
const REF = {
  L: {
    ages: [0, 6, 12, 18, 24, 36, 48, 60],
    median: [49.9, 67.6, 75.7, 82.3, 87.8, 96.1, 103.3, 110.0],
    sd: [1.9, 2.3, 2.6, 2.9, 3.2, 3.6, 4.0, 4.4],
  },
  P: {
    ages: [0, 6, 12, 18, 24, 36, 48, 60],
    median: [49.1, 65.7, 74.0, 80.7, 86.4, 95.1, 102.7, 109.4],
    sd: [1.9, 2.3, 2.6, 2.9, 3.3, 3.7, 4.1, 4.5],
  },
}

function interpolate(ages, values, age) {
  if (age <= ages[0]) return values[0]
  if (age >= ages[ages.length - 1]) return values[values.length - 1]
  const i = ages.findIndex((a) => a > age)
  const ratio = (age - ages[i - 1]) / (ages[i] - ages[i - 1])
  return values[i - 1] + ratio * (values[i] - values[i - 1])
}

export function getReference(gender, ageMonths) {
  const ref = REF[gender] || REF.L
  const median = interpolate(ref.ages, ref.median, ageMonths)
  const sd = interpolate(ref.ages, ref.sd, ageMonths)
  return { median, sd, minus2: median - 2 * sd, minus3: median - 3 * sd }
}

// Usia (bulan) pada tanggal pengukuran tertentu
export function ageAtDate(birthDate, date) {
  const lahir = new Date(birthDate)
  const ukur = new Date(date)
  let bulan = (ukur.getFullYear() - lahir.getFullYear()) * 12 + (ukur.getMonth() - lahir.getMonth())
  if (ukur.getDate() < lahir.getDate()) bulan -= 1
  return Math.max(bulan, 0)
}

// Kategori TB/U: < -3 sangat pendek, -3 s/d < -2 pendek, -2 s/d +3 normal, > +3 tinggi
export function estimateStunting({ gender, ageMonths, height }) {
  const { median, sd } = getReference(gender, ageMonths)
  const zScore = Math.round(((height - median) / sd) * 100) / 100

  let status = 'normal'
  if (zScore < -3) status = 'sangat_pendek'
  else if (zScore < -2) status = 'pendek'
  else if (zScore > 3) status = 'tinggi'

  return { zScore, status }
}