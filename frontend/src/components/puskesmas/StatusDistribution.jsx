import { STUNTING_STATUS } from '../../utils/constants'

const barColor = {
  sangat_pendek: 'bg-danger',
  pendek: 'bg-warning',
  normal: 'bg-success',
  tinggi: 'bg-info',
}

const ORDER = ['normal', 'tinggi', 'pendek', 'sangat_pendek']

export default function StatusDistribution({ counts, total }) {
  if (!total) {
    return <p className="py-6 text-center text-sm text-text-muted">Belum ada data pengukuran.</p>
  }

  return (
    <ul className="space-y-3">
      {ORDER.map((key) => {
        const value = counts[key] || 0
        const percent = Math.round((value / total) * 100)
        return (
          <li key={key}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-text">{STUNTING_STATUS[key].label}</span>
              <span className="text-text-muted">{value} anak ({percent}%)</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-border">
              <div className={`h-full rounded-full ${barColor[key]}`} style={{ width: `${percent}%` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}