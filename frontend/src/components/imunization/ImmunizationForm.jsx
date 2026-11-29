import { useForm } from "react-hook-form";
import Input from "../common/Input";
import Button from "../common/Button";
import { todayISO } from "../../utils/formatDate";
import { useEffect, useState } from "react";
import { getVaccineTypes } from "../../services/contentService";

export default function ImmunizationForm({
  onSubmit,
  onCancel,
  defaultValues,
}) {
  const [vaccines, setVaccines] = useState([]);
  useEffect(() => {
    getVaccineTypes({ onlyActive: true })
      .then((list) => setVaccines(list.map((v) => v.name)))
      .catch(() => setVaccines([]));
  }, []);

  const editing = Boolean(defaultValues);

  const options =
    defaultValues?.title && !vaccines.includes(defaultValues.title)
      ? [defaultValues.title, ...vaccines]
      : vaccines;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: defaultValues || {} });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Jenis Imunisasi"
        as="select"
        {...register("title", { required: "Pilih jenis imunisasi" })}
        error={errors.title?.message}
      >
        <option value="">-- Pilih --</option>
        {options.map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </Input>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Tanggal"
          type="date"
          min={editing ? undefined : todayISO()}
          {...register("date", { required: "Tanggal wajib diisi" })}
          error={errors.date?.message}
        />
        <Input label="Jam" type="time" {...register("time")} />
      </div>

      <Input
        label="Lokasi"
        placeholder="Contoh: Posyandu Melati, RW 03"
        {...register("location", { required: "Lokasi wajib diisi" })}
        error={errors.location?.message}
      />

      <Input
        label="Usia Sasaran"
        placeholder="Contoh: Bayi 9 bulan"
        {...register("targetAge")}
      />

      <Input
        label="Catatan"
        as="textarea"
        rows={2}
        placeholder="Contoh: Bawa buku KIA"
        {...register("note")}
      />

      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit" loading={isSubmitting}>
          {editing ? "Simpan Perubahan" : "Buat Jadwal"}
        </Button>
      </div>
    </form>
  );
}
