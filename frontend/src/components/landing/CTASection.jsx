import Button from "../common/Button"
import { useNavigate } from "react-router-dom";

export default function CTASection() {
  const navigate = useNavigate();
  return (
    <section className="lg:px-32 px-6 py-8 md:px-10 lg:py-12">
      <div className="mx-auto rounded-3xl bg-primary px-6 py-8 text-center text-white md:py-12">
        <h2 className="text-xl md:text-3xl font-bold">
          Mulai pantau tumbuh kembang anak Anda hari ini
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 lg:text-base">
          Gratis untuk warga di wilayah cakupan puskesmas. Daftar dan catat
          pengukuran pertama anak Anda.
        </p>
        <Button
          variant="accent"
          onClick={() => navigate("/register")}
          className="mt-8 inline-flex rounded-lg bg-accent px-6 py-3 font-medium text-white hover:bg-accent/90 transition"
        >
          Daftar Gratis
        </Button>
      </div>
    </section>
  )
}