import { Ruler, Apple, Clock } from 'lucide-react'
import Card from '../common/Card'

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
    <section id="tentang" className="scroll-mt-16 bg-surface">
      <div className="mx-auto lg:px-32 px-6 py-8 md:px-10 lg:py-12">
        <div className="">
          <p className="text-xs font-semibold text-primary md:text-sm">Tentang</p>
          <h2 className="mt-1 text-xl lg:text-3xl font-bold text-text">
            Mengenal stunting dan pentingnya pencegahan dini
          </h2>
        </div>

        <div className="mt-4 grid gap-2 lg:mt-6 lg:gap-4 md:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
            <Card 
            variant='secondary'
            hoverable="true"
            rounded='lg'
            key={title} 
            className="p-4 lg:p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
                <Icon className='size-5' />
              </span>
              <h3 className="mt-3 text-base font-semibold text-text lg:text-lg">{title}</h3>
              <p className="mt-1 text-xs text-text-muted lg:text-sm">{text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}