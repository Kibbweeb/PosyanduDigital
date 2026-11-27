import { Activity, Baby, Syringe, Megaphone } from 'lucide-react'
import Card from '../common/Card'

const features = [
  {
    icon: Activity,
    title: 'Pantau Pertumbuhan',
    text: 'Catat tinggi dan berat badan anak, lalu lihat hasil deteksi stunting beserta grafik perkembangannya.',
    iconBox: 'bg-primary-light text-primary',
  },
  {
    icon: Baby,
    title: 'Milestone Anak',
    text: 'Lihat tahapan perkembangan sesuai usia anak, dari motorik hingga bahasa, dalam bentuk linimasa.',
    iconBox: 'bg-milestone/10 text-milestone',
  },
  {
    icon: Syringe,
    title: 'Jadwal Imunisasi',
    text: 'Dapatkan jadwal dan informasi imunisasi langsung dari puskesmas di wilayah Anda.',
    iconBox: 'bg-info/10 text-info',
  },
  {
    icon: Megaphone,
    title: 'Informasi dan Edukasi',
    text: 'Baca tips gizi dan pengasuhan, serta pengumuman kegiatan dari puskesmas setempat.',
    iconBox: 'bg-accent/10 text-accent',
  },
]

export default function FeatureSection() {
  return (
    <section id="fitur" className="scroll-mt-16">
      <div className="mx-auto lg:px-32 px-6 py-8 md:px-10 lg:py-12">
        <div className="">
          <p className="text-xs font-semibold text-primary md:text-sm">Fitur</p>
          <h2 className="mt-1 text-xl lg:text-3xl font-bold text-text">
            Semua yang dibutuhkan orang tua dalam satu tempat
          </h2>
        </div>

        <div className="mt-4 grid gap-4 lg:mt-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text, iconBox }) => (
            <Card
              rounded='xl'
              key={title}
              className="rounded-2xl border border-border bg-surface p-6 transition hover:shadow-md hover:-translate-y-0.5"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBox}`}>
                <Icon size={22} />
              </span>
              <h3 className="mt-3 text-base font-semibold text-text">{title}</h3>
              <p className="mt-1 text-xs text-text-muted lg:text-sm">{text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}