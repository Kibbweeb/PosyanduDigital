import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from backend.app.ml.predict import prediksi_risiko

dasar = dict(umur_bln=18, jenis_kelamin="L", tinggi_ibu=150, bmi_ibu=22,
             ibu_umur_melahirkan=25, ibu_sekolah=2, ayah_sekolah=2,
             perkotaan=0, jumlah_ruang=4, berat_lahir=3.0)
print(prediksi_risiko(**dasar, tinggi_ayah=158))
print(prediksi_risiko(**dasar, tinggi_ayah=172))
print(prediksi_risiko(**dasar))        # tinggi ayah kosong tetap harus berjalan