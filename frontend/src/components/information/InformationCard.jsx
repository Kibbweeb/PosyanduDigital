import { useState } from 'react'
import { Pin, Pencil, Trash2, ChevronDown } from 'lucide-react'
import Badge from '../common/Badge'
import { INFO_CATEGORIES } from '../../utils/constants'

function formatTanggal(iso) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function InformationCard({ item, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  const cat = INFO_CATEGORIES[item.category] || { label: item.category, variant: 'neutral' }
  const long = item.content.length > 160

  return (
    <article className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={cat.variant}>{cat.label}</Badge>
        {item.pinned && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800">
            <Pin size={12} /> Disematkan
          </span>
        )}
        <span className="ml-auto text-xs text-text-muted">{formatTanggal(item.createdAt)}</span>
      </div>

      <h3 className="mt-3 font-semibold text-text">{item.title}</h3>

      <p className={`mt-1 whitespace-pre-line text-sm text-text-muted ${open ? '' : 'line-clamp-3'}`}>
        {item.content}
      </p>

      {long && (
        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {open ? 'Tutup' : 'Baca selengkapnya'}
          <ChevronDown size={14} className={open ? 'rotate-180' : ''} />
        </button>
      )}

      {(onEdit || onDelete) && (
        <div className="mt-3 flex gap-2 border-t border-border pt-3">
          {onEdit && (
            <button
              onClick={() => onEdit(item)}
              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-text hover:bg-background"
            >
              <Pencil size={14} /> Ubah
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(item)}
              className="inline-flex items-center gap-1 rounded-lg border border-danger/30 px-3 py-1.5 text-xs text-danger hover:bg-danger/10"
            >
              <Trash2 size={14} /> Hapus
            </button>
          )}
        </div>
      )}
    </article>
  )
}