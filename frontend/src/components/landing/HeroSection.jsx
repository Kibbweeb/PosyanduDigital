import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, TrendingUp } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-b from-primary-light/60 to-background">
      <div className="mx-auto lg:px-32 px-6 py-8 md:px-10 lg:py-12 grid gap-6 lg:gap-8 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-surface border border-border px-3 py-1 text-[10px] lg:text-xs lg:py-2 font-medium text-primary">
            <ShieldCheck className="size-3 lg:size-4" />
            Terhubung langsung dengan puskesmas setempat
          </span>

          <h1 className="mt-4 text-3xl lg:text-5xl font-bold leading-tight text-text">
            Pantau tumbuh kembang anak,{" "}
            <span className="text-primary">cegah stunting</span> sejak dini
          </h1>

          <p className="mt-4 text-text-muted text-sm lg:text-base">
            Catat pertumbuhan anak, pantau milestone, dan dapatkan jadwal
            imunisasi dari puskesmas di wilayah Anda, semua dalam satu tempat.
          </p>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Button
              size="md"
              onClick={() => navigate("/register")}
              className="flex items-center justify-center gap-1 bg-primary font-medium text-white hover:bg-primary-hover transition"
            >
              Daftar Sekarang <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Kartu ilustrasi (data contoh) */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-sm">
          <Card
            hoverable="true"
            rounded="lg"
            className="rounded-3xl bg-surface border border-border shadow-lg p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-text-muted">Contoh tampilan</p>
                <p className="font-semibold text-text">Andi, 18 bulan</p>
              </div>
              <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-medium text-primary">
                Normal
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-background p-3">
                <p className="text-xs text-text-muted">Tinggi badan</p>
                <p className="text-base font-bold text-text lg:text-lg">
                  80,5 <span className="text-xs font-normal lg:text-sm">cm</span>
                </p>
              </div>
              <div className="rounded-lg bg-background p-3">
                <p className="text-xs text-text-muted">Berat badan</p>
                <p className="text-base font-bold text-text lg:text-lg">
                  10,2 <span className="text-xs font-normal lg:text-sm">kg</span>
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-milestone/5 border-l-4 border-milestone p-3">
              <p className="text-xs text-text-muted">Milestone berikutnya</p>
              <p className="text-sm font-medium text-milestone">
                Berjalan mandiri
              </p>
            </div>
          </Card>

          <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 rounded-lg bg-surface border border-border shadow-md px-3 py-2">
            <TrendingUp className="text-primary size-4" />
            <span className="text-[10px] font-medium text-text lg:text-xs">
              Pertumbuhan terpantau
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
