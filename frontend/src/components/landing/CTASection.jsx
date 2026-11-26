import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="px-4 pb-16">
      <div className="mx-auto max-w-6xl rounded-3xl bg-primary px-6 py-12 text-center text-white md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold">
          Mulai pantau tumbuh kembang anak Anda hari ini
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">
          Gratis untuk warga di wilayah cakupan puskesmas. Daftar dan catat
          pengukuran pertama anak Anda.
        </p>
        <Link
          to="/register"
          className="mt-8 inline-flex rounded-lg bg-accent px-6 py-3 font-medium text-white hover:bg-accent/90 transition"
        >
          Daftar Gratis
        </Link>
      </div>
    </section>
  )
}