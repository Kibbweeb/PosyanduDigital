const steps = [
  { title: 'Buat akun', text: 'Daftar dengan data diri dan pilih puskesmas di wilayah Anda.' },
  { title: 'Daftarkan anak', text: 'Isi nama, tanggal lahir, dan jenis kelamin anak.' },
  { title: 'Catat pertumbuhan', text: 'Masukkan hasil pengukuran, sistem menampilkan status gizinya.' },
  { title: 'Ikuti jadwal', text: 'Terima informasi imunisasi dan pantauan dari puskesmas.' },
]

export default function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Cara Kerja</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-bold text-text">
            Mulai dalam empat langkah mudah
          </h2>
        </div>

        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                {i + 1}
              </span>
              <h3 className="mt-3 font-semibold text-text">{s.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}