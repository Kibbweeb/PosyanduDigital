export const milestones = [
  { month: 3, title: 'Mengangkat kepala saat tengkurap' },
  { month: 6, title: 'Duduk dengan bantuan' },
  { month: 9, title: 'Merangkak' },
  { month: 12, title: 'Berdiri sambil berpegangan' },
  { month: 18, title: 'Berjalan mandiri' },
  { month: 24, title: 'Menyebut kalimat dua kata' },
  { month: 36, title: 'Berbicara dengan kalimat sederhana' },
]

export function getNextMilestone(ageMonths) {
  return milestones.find((m) => m.month > ageMonths) || null
}