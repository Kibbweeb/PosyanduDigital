import { Check, Clock, AlertCircle } from 'lucide-react'
import Badge from '../common/Badge'
import { CATEGORIES } from '../../utils/milestoneData'

const stateStyle = {
  achieved: { box: 'border-milestone/30 bg-milestone/5', title: 'text-text' },
  current: { box: 'border-milestone bg-surface', title: 'text-text' },
  late: { box: 'border-warning/40 bg-warning/5', title: 'text-text' },
  upcoming: { box: 'border-border bg-surface opacity-70', title: 'text-text-muted' },
}

export default function MilestoneCard({ milestone, state, onToggle, busy }) {
  const style = stateStyle[state]
  const achieved = state === 'achieved'

  return (
    <div className={`flex items-start gap-3 rounded-xl border p-3 transition ${style.box}`}>
      <button
        type="button"
        onClick={() => onToggle(milestone.id, !achieved)}
        disabled={busy}
        aria-label={achieved ? 'Batalkan centang' : 'Tandai sudah tercapai'}
        aria-pressed={achieved}
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition disabled:opacity-50 ${
          achieved
            ? 'border-milestone bg-milestone text-white'
            : 'border-border bg-surface text-transparent hover:border-milestone'
        }`}
      >
        <Check size={14} strokeWidth={3} />
      </button>

      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium ${style.title}`}>{milestone.title}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <Badge variant="milestone">{CATEGORIES[milestone.category].label}</Badge>
          {state === 'current' && (
            <span className="inline-flex items-center gap-1 text-xs text-milestone">
              <Clock size={12} /> Waktunya dipantau
            </span>
          )}
          {state === 'late' && (
            <span className="inline-flex items-center gap-1 text-xs text-amber-800">
              <AlertCircle size={12} /> Belum tercatat, konsultasikan ke puskesmas
            </span>
          )}
        </div>
      </div>
    </div>
  )
}