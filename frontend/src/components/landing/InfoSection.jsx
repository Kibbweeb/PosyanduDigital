import { Salad, Baby, Droplets } from 'lucide-react'

const articles = [
  {
    icon: Salad,
    tag: 'Gizi',
    title: 'Protein hewani dalam MPASI',
    text: 'Telur, ikan, dan daging membantu pertumbuhan anak. Kenalkan sejak anak mulai MPASI di usia 6 bulan.',
  },
  {
    icon: Baby,
    tag: 'ASI',
    title: 'ASI eksklusif 6 bulan',
    text: 'Berikan ASI saja pada 6 bulan pertama, lalu lanjutkan bersama makanan pendamping hingga usia 2 tahun.',
  },
  {
    icon: Droplets,
    tag: 'Kebersihan',
    title: 'Air bersih dan cuci tangan',
    text: 'Infeksi berulang seperti diare mengganggu penyerapan gizi. Menjaga kebersihan ikut mencegah stunting.',
  },
]

export default function InfoSection() {
  return (
    <section id="informasi" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Informasi</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-bold text-text">
            Tips singkat untuk tumbuh kembang anak
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {articles.map(({ icon: Icon, tag, title, text }) => (
            <article key={title} className="rounded-2xl border border-border bg-surface overflow-hidden">
              <div className="flex h-28 items-center justify-center bg-primary-light text-primary">
                <Icon size={40} />
              </div>
              <div className="p-5">
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                  {tag}
                </span>
                <h3 className="mt-3 font-semibold text-text">{title}</h3>
                <p className="mt-1 text-sm text-text-muted">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}