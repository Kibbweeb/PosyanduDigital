from functools import lru_cache

import joblib
import pandas as pd

from app.core.config import settings

# Data kunci: bila 3 atau lebih kosong, model tidak dijalankan
KUNCI = ("tinggi_ibu", "berat_lahir", "ibu_sekolah", "ayah_sekolah")
BATAS_KOSONG = 3


@lru_cache(maxsize=1)
def muat_paket():
    """Muat model sekali saja. Hanya muat berkas dari sumber tepercaya (format pickle)."""
    path = settings.model_path
    if not path.exists():
        raise FileNotFoundError(f"Berkas model tidak ditemukan: {path}")
    return joblib.load(path)


def prediksi_risiko(umur_bln, jenis_kelamin, tinggi_ibu=None, bmi_ibu=None,
                    ibu_umur_melahirkan=None, ibu_sekolah=None, tinggi_ayah=None,
                    ayah_sekolah=None, perkotaan=None, jumlah_ruang=None,
                    berat_lahir=None):
    """jenis_kelamin: 'L' atau 'P'. Nilai kosong boleh None."""
    if jenis_kelamin not in ("L", "P"):
        raise ValueError("jenis_kelamin harus 'L' atau 'P'")

    baris = {
        "umur_bln": umur_bln,
        "perempuan": 1 if jenis_kelamin == "P" else 0,
        "tinggi_ibu": tinggi_ibu, "bmi_ibu": bmi_ibu,
        "tinggi_ayah": tinggi_ayah,
        "ibu_umur_melahirkan": ibu_umur_melahirkan, "ibu_sekolah": ibu_sekolah,
        "tinggi_ibu_kosong": int(tinggi_ibu is None),
        "ayah_sekolah": ayah_sekolah, "perkotaan": perkotaan,
        "jumlah_ruang": jumlah_ruang,
        "berat_lahir": berat_lahir, "berat_lahir_kosong": int(berat_lahir is None),
    }
    kosong = [k for k in KUNCI if baris[k] is None]

    # Terlalu sedikit data: jangan beri skor yang bisa disalahartikan sebagai "aman"
    if len(kosong) >= BATAS_KOSONG:
        return {
            "skor": None,
            "tingkat_risiko": "tidak dapat dinilai",
            "data_kosong": kosong,
            "catatan": "Data terlalu sedikit untuk prediksi yang bermakna.",
        }

    paket = muat_paket()
    X = pd.DataFrame([baris])[paket["fitur"]].astype(float)
    p = float(paket["model"].predict_proba(X)[0, 1])
    b = paket["batas_risiko"]
    tingkat = "tinggi" if p >= b["tinggi"] else "sedang" if p >= b["sedang"] else "rendah"

    return {
        "skor": round(p, 3),
        "tingkat_risiko": tingkat,
        "data_kosong": kosong,
        "catatan": "Prediksi kurang andal karena data tidak lengkap." if kosong else "",
    }