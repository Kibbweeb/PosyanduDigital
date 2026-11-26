import { Ruler, Apple, Clock } from 'lucide-react'

const points = [
  {
    icon: Ruler,
    title: 'Apa itu stunting?',
    text: 'Kondisi anak bertubuh lebih pendek dari standar usianya akibat kekurangan gizi dalam waktu lama. Penilaiannya memakai tinggi badan menurut umur (TB/U) berdasarkan standar WHO.',
  },
  {
    icon: Clock,
    title: '1.000 hari pertama',
    text: 'Masa dari kehamilan hingga anak berusia 2 tahun adalah periode paling menentukan. Pencegahan paling efektif dilakukan pada masa ini.',
  },
  {
    icon: Apple,
    title: 'Bisa dicegah',
    text: 'Gizi seimbang, ASI eksklusif, imunisasi lengkap, sanitasi bersih, dan pemeriksaan rutin membantu anak tumbuh optimal.',
  },
]

export default function AboutSection() {
  return (
    <section id="tentang" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Tentang</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-bold text-text">
            Mengenal stunting dan pentingnya pencegahan dini
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-background p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-semibold text-text">{title}</h3>
              <p className="mt-1 text-sm text-text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}