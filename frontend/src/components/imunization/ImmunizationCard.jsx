import {
  CalendarDays,
  Clock,
  MapPin,
  Syringe,
  Users,
  Pencil,
  Trash2,
  Copy,
} from "lucide-react";
import Badge from "../common/Badge";
import { formatDate, daysUntil } from "../../utils/formatDate";

function getStatus(date) {
  const d = daysUntil(date);
  if (d < 0) return { label: "Selesai", variant: "neutral" };
  if (d === 0) return { label: "Hari ini", variant: "warning" };
  if (d === 1) return { label: "Besok", variant: "warning" };
  if (d <= 7) return { label: `${d} hari lagi`, variant: "info" };
  return { label: `${d} hari lagi`, variant: "neutral" };
}

export default function ImmunizationCard({
  item,
  onEdit,
  onDelete,
  onDuplicate,
}) {
  {
    onDuplicate && (
      <button
        onClick={() => onDuplicate(item)}
        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-text hover:bg-background"
      >
        <Copy size={14} /> Duplikat
      </button>
    );
  }

  const status = getStatus(item.date);
  const past = daysUntil(item.date) < 0;

  return (
    <div
      className={`rounded-2xl border border-border bg-surface p-4 ${past ? "opacity-70" : ""}`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-info/10 text-info">
          <Syringe size={22} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-semibold text-text">{item.title}</h3>
            <Badge variant={status.variant}>{status.label}</Badge>
          </div>

          <ul className="mt-2 space-y-1 text-sm text-text-muted">
            <li className="flex items-center gap-2">
              <CalendarDays size={14} className="shrink-0" />{" "}
              {formatDate(item.date)}
            </li>
            {item.time && (
              <li className="flex items-center gap-2">
                <Clock size={14} className="shrink-0" /> {item.time} WIB
              </li>
            )}
            <li className="flex items-center gap-2">
              <MapPin size={14} className="shrink-0" /> {item.location}
            </li>
            {item.targetAge && (
              <li className="flex items-center gap-2">
                <Users size={14} className="shrink-0" /> Sasaran:{" "}
                {item.targetAge}
              </li>
            )}
          </ul>

          {item.note && (
            <p className="mt-3 rounded-lg bg-background px-3 py-2 text-xs text-text-muted">
              Catatan: {item.note}
            </p>
          )}

          {(onEdit || onDelete) && (
            <div className="mt-3 flex gap-2">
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
        </div>
      </div>
    </div>
  );
}
