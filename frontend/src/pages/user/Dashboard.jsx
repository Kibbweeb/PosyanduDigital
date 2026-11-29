import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Baby,
  Syringe,
  CalendarDays,
  MapPin,
  ArrowRight,
  Lightbulb,
  Ruler,
  Weight,
} from "lucide-react";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { Skeleton } from "../../components/common/Loading";
import ChildSelector from "../../components/child/ChildSelector";
import { useAuth } from "../../hooks/useAuth";
import { useChildren } from "../../hooks/useChildren";
import { getLatestGrowth } from "../../services/growthService";
import { getUpcomingImmunizations } from "../../services/immunizationService";
import { calculateAgeMonths, formatAge } from "../../utils/calculateAge";
import { getNextMilestone } from "../../utils/milestoneData";
import { STUNTING_STATUS } from "../../utils/constants";

const tips = [
  "Berikan ASI eksklusif pada 6 bulan pertama.",
  "Sertakan protein hewani (telur, ikan, daging) di setiap MPASI.",
  "Bawa anak ke posyandu atau puskesmas setiap bulan untuk ditimbang dan diukur.",
  "Cuci tangan dengan sabun sebelum menyiapkan makanan dan menyuapi anak.",
  "Pastikan imunisasi anak lengkap sesuai jadwal.",
];

function formatTanggal(iso) {
  return new Date(iso).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function daysLeft(iso) {
  const diff = Math.ceil((new Date(iso) - new Date()) / 86400000);
  if (diff <= 0) return "Hari ini";
  if (diff === 1) return "Besok";
  return `${diff} hari lagi`;
}

export default function UserDashboard() {
  const { user } = useAuth();
  const { selectedChild } = useChildren();
  const [growth, setGrowth] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedChild) return;
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const [g, s] = await Promise.all([
          getLatestGrowth(selectedChild.id),
          getUpcomingImmunizations(),
        ]);
        if (!cancelled) {
          setGrowth(g);
          setSchedules(s);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [selectedChild]);

  if (!selectedChild) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 text-center text-sm text-text-muted">
        Data anak tidak ditemukan.{" "}
        <Link
          to="/user/child"
          className="text-primary font-medium hover:underline"
        >
          Buka Profil Anak
        </Link>
      </div>
    );
  }

  const ageMonths = calculateAgeMonths(selectedChild.birthDate);
  const nextMilestone = getNextMilestone(ageMonths);
  const status = growth?.status ? STUNTING_STATUS[growth.status] : null;
  const tip = tips[new Date().getDate() % tips.length];

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Sapaan */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Halo, {user.name}!</h1>
          <p className="text-sm text-text-muted">
            Ringkasan tumbuh kembang anak Anda.
          </p>
        </div>
        <ChildSelector />
      </div>

      {/* Ringkasan anak */}
      <div className="rounded-2xl bg-primary p-5 text-white">
        <p className="text-sm text-white/80">Anak</p>
        <h2 className="text-xl font-bold">{selectedChild.name}</h2>
        <p className="mt-1 text-sm text-white/90">
          {selectedChild.gender === "L" ? "Laki-laki" : "Perempuan"} ·{" "}
          {formatAge(ageMonths)}
        </p>
        <Link
          to="/user/child"
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white underline underline-offset-2 hover:text-white/80"
        >
          Kelola data anak <ArrowRight size={14} />
        </Link>
      </div>

      {/* Status pertumbuhan */}
      <Card
        title="Pertumbuhan Terakhir"
        action={
          <Link
            to="/user/growth"
            className="text-sm font-medium text-primary hover:underline"
          >
            Lihat detail
          </Link>
        }
      >
        {loading ? (
          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="h-16" />
            <Skeleton className="h-16" />
            <Skeleton className="h-16" />
          </div>
        ) : growth ? (
          <>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-background p-3">
                <p className="flex items-center gap-1 text-xs text-text-muted">
                  <Ruler size={12} /> Tinggi
                </p>
                <p className="text-lg font-bold text-text">
                  {growth.height}{" "}
                  <span className="text-xs font-normal">cm</span>
                </p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="flex items-center gap-1 text-xs text-text-muted">
                  <Weight size={12} /> Berat
                </p>
                <p className="text-lg font-bold text-text">
                  {growth.weight}{" "}
                  <span className="text-xs font-normal">kg</span>
                </p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs text-text-muted">Status</p>
                <div className="mt-1.5">
                  {status ? (
                    <Badge variant={status.variant}>{status.label}</Badge>
                  ) : (
                    <Badge>Belum dinilai</Badge>
                  )}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs text-text-muted">
              Diukur pada {formatTanggal(growth.date)}
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary">
              <Activity size={24} />
            </span>
            <p className="text-sm text-text-muted">
              Belum ada data pengukuran untuk {selectedChild.name}.
            </p>
            <Link to="/user/growth">
              <Button size="sm" icon={ArrowRight}>
                Input Pertumbuhan
              </Button>
            </Link>
          </div>
        )}
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Imunisasi */}
        <Card
          title="Jadwal Imunisasi"
          action={
            <Link
              to="/user/immunization"
              className="text-sm font-medium text-primary hover:underline"
            >
              Semua jadwal
            </Link>
          }
        >
          {loading ? (
            <Skeleton className="h-20" />
          ) : schedules.length === 0 ? (
            <p className="py-4 text-center text-sm text-text-muted">
              Belum ada jadwal dari puskesmas.
            </p>
          ) : (
            <ul className="space-y-3">
              {schedules.slice(0, 2).map((s) => (
                <li
                  key={s.id}
                  className="flex gap-3 rounded-xl border border-border p-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-info/10 text-info">
                    <Syringe size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-text">{s.title}</p>
                      <Badge variant="info">{daysLeft(s.date)}</Badge>
                    </div>
                    <p className="mt-1 flex items-center gap-1 text-xs text-text-muted">
                      <CalendarDays size={12} /> {formatTanggal(s.date)}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-text-muted">
                      <MapPin size={12} /> {s.location}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Milestone */}
        <Card
          title="Milestone Berikutnya"
          action={
            <Link
              to="/user/milestone"
              className="text-sm font-medium text-milestone hover:underline"
            >
              Lihat semua
            </Link>
          }
        >
          {nextMilestone ? (
            <div className="rounded-xl border-l-4 border-milestone bg-milestone/5 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-milestone/10 text-milestone">
                <Baby size={22} />
              </span>
              <p className="mt-3 font-semibold text-milestone">
                {nextMilestone.title}
              </p>
              <p className="text-sm text-text-muted">
                Umumnya dicapai di sekitar usia {nextMilestone.month} bulan
              </p>
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-text-muted">
              Semua milestone dalam daftar sudah terlewati.
            </p>
          )}
          <p className="mt-3 text-xs text-text-muted">
            Setiap anak berkembang dengan kecepatan berbeda. Konsultasikan ke
            puskesmas jika ada kekhawatiran.
          </p>
        </Card>
      </div>

      {/* Tips */}
      <div className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Lightbulb size={20} />
        </span>
        <div>
          <p className="text-sm font-semibold text-text">Tips hari ini</p>
          <p className="text-sm text-text-muted">{tip}</p>
        </div>
      </div>
    </div>
  );
}
