const steps = [
  { title: 'Buat akun', text: 'Daftar dengan data diri dan pilih puskesmas di wilayah Anda.' },
  { title: 'Daftarkan anak', text: 'Isi nama, tanggal lahir, dan jenis kelamin anak.' },
  { title: 'Catat pertumbuhan', text: 'Masukkan hasil pengukuran, sistem menampilkan status gizinya.' },
  { title: 'Ikuti jadwal', text: 'Terima informasi imunisasi dan pantauan dari puskesmas.' },
]

export default function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="scroll-mt-16 bg-surface">
      <div className="mx-auto lg:px-32 px-6 py-8 md:px-10 lg:py-12">
        <div className="">
          <p className="text-xs font-semibold text-primary md:text-sm">Cara Kerja</p>
          <h2 className="mt-1 text-xl lg:text-3xl font-bold text-text">
            Mulai dalam empat langkah mudah
          </h2>
        </div>

        <ol className="mt-4 grid gap-6 lg:mt-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col items-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                {i + 1}
              </span>
              <h3 className="mt-3 text-base font-semibold text-text lg:text-lg">{s.title}</h3>
              <p className="mt-1 text-xs text-text-muted text-center lg:text-sm">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}