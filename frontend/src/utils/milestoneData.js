// CONTOH untuk pengembangan. Verifikasi dengan Buku KIA/KPSP sebelum dipublikasikan.
export const CATEGORIES = {
  kasar: { label: 'Motorik Kasar' },
  halus: { label: 'Motorik Halus' },
  bahasa: { label: 'Bahasa' },
  sosial: { label: 'Sosial' },
}

export const milestones = [
  { id: 'm3-1', month: 3, category: 'kasar', title: 'Mengangkat kepala saat tengkurap' },
  { id: 'm3-2', month: 3, category: 'sosial', title: 'Tersenyum saat diajak bicara' },
  { id: 'm3-3', month: 3, category: 'bahasa', title: 'Mengeluarkan suara "aaa" atau "ooo"' },

  { id: 'm6-1', month: 6, category: 'kasar', title: 'Berguling dari telentang ke tengkurap' },
  { id: 'm6-2', month: 6, category: 'halus', title: 'Meraih dan memegang mainan' },
  { id: 'm6-3', month: 6, category: 'bahasa', title: 'Mengoceh dengan suku kata' },

  { id: 'm9-1', month: 9, category: 'kasar', title: 'Duduk tanpa bantuan' },
  { id: 'm9-2', month: 9, category: 'halus', title: 'Memindahkan benda dari satu tangan ke tangan lain' },
  { id: 'm9-3', month: 9, category: 'sosial', title: 'Bermain "cilukba"' },

  { id: 'm12-1', month: 12, category: 'kasar', title: 'Berdiri sambil berpegangan' },
  { id: 'm12-2', month: 12, category: 'halus', title: 'Menjumput benda kecil dengan jari' },
  { id: 'm12-3', month: 12, category: 'bahasa', title: 'Mengucapkan satu kata bermakna' },

  { id: 'm18-1', month: 18, category: 'kasar', title: 'Berjalan mandiri' },
  { id: 'm18-2', month: 18, category: 'halus', title: 'Mencoret-coret dengan alat tulis' },
  { id: 'm18-3', month: 18, category: 'bahasa', title: 'Menyebut beberapa kata' },

  { id: 'm24-1', month: 24, category: 'kasar', title: 'Berlari' },
  { id: 'm24-2', month: 24, category: 'bahasa', title: 'Menyebut kalimat dua kata' },
  { id: 'm24-3', month: 24, category: 'sosial', title: 'Meniru kegiatan orang dewasa' },

  { id: 'm36-1', month: 36, category: 'kasar', title: 'Melompat dengan dua kaki' },
  { id: 'm36-2', month: 36, category: 'halus', title: 'Menggambar lingkaran' },
  { id: 'm36-3', month: 36, category: 'bahasa', title: 'Berbicara dengan kalimat sederhana' },
  { id: 'm36-4', month: 36, category: 'sosial', title: 'Bermain bersama teman' },
]

// Dipakai Dashboard: milestone terdekat yang usianya belum terlewati
export function getNextMilestone(ageMonths) {
  return milestones.find((m) => m.month > ageMonths) || null
}

// Status satu milestone terhadap usia anak
// achieved | upcoming | current | late
export function getMilestoneState(milestone, ageMonths, achieved) {
  if (achieved) return 'achieved'
  if (milestone.month > ageMonths) return 'upcoming'
  if (ageMonths - milestone.month >= 3) return 'late'
  return 'current'
}