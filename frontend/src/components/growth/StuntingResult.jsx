import { CheckCircle2, AlertTriangle, AlertOctagon, Info } from 'lucide-react'
import Badge from '../common/Badge'
// import { STUNTING_STATUS } from '../../utils/constants'

const content = {
  normal: {
    icon: CheckCircle2,
    box: 'border-success/30 bg-success/5',
    iconColor: 'text-success',
    message: 'Tinggi badan anak sesuai dengan usianya. Lanjutkan pemberian gizi seimbang dan pengukuran rutin setiap bulan.',
  },
  pendek: {
    icon: AlertTriangle,
    box: 'border-warning/40 bg-warning/5',
    iconColor: 'text-warning',
    message: 'Tinggi badan anak berada di bawah standar usianya. Sebaiknya konsultasikan ke puskesmas untuk pemeriksaan dan arahan gizi.',
  },
  sangat_pendek: {
    icon: AlertOctagon,
    box: 'border-danger/30 bg-danger/5',
    iconColor: 'text-danger',
    message: 'Tinggi badan anak jauh di bawah standar usianya. Segera bawa anak ke puskesmas untuk pemeriksaan lebih lanjut.',
  },
  tinggi: {
    icon: Info,
    box: 'border-info/30 bg-info/5',
    iconColor: 'text-info',
    message: 'Tinggi badan anak di atas rata-rata usianya. Pantau terus pertumbuhannya dan konsultasikan ke puskesmas bila perlu.',
  },
}

export default function StuntingResult({ result, childName }) {
  if (!result) return null

  const meta = STUNTING_STATUS[result.status]
  const view = content[result.status]
  if (!meta || !view) return null
  const Icon = view.icon

  return (
    <div className={`rounded-2xl border p-5 ${view.box}`}>
      <div className="flex items-start gap-3">
        <Icon size={28} className={`shrink-0 ${view.iconColor}`} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-text">Hasil Deteksi {childName}</h3>
            <Badge variant={meta.variant}>{meta.label}</Badge>
          </div>
          <p className="mt-2 text-sm text-text-muted">{view.message}</p>

          <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-text-muted">Usia</dt>
              <dd className="font-medium text-text">{result.ageMonths} bln</dd>
            </div>
            <div>
              <dt className="text-xs text-text-muted">Tinggi</dt>
              <dd className="font-medium text-text">{result.height} cm</dd>
            </div>
            <div>
              <dt className="text-xs text-text-muted">Z-score TB/U</dt>
              <dd className="font-medium text-text">{result.zScore}</dd>
            </div>
          </dl>

          <p className="mt-3 text-xs text-text-muted">
            Hasil ini bersifat informasi awal dan bukan diagnosis. Penilaian akhir dilakukan tenaga kesehatan di puskesmas.
          </p>
        </div>
      </div>
    </div>
  )
}