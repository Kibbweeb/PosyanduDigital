from typing import Literal, Optional
from fastapi import FastAPI
from pydantic import BaseModel, Field
from app.ml.predict import prediksi_risiko

app = FastAPI(title="Posyandu Digital - API Risiko Stunting")

@app.get("/")
def beranda():
    return {"layanan": "Posyandu Digital - API Risiko Stunting", "dokumentasi": "/docs"}

class InputAnak(BaseModel):
    umur_bln: float = Field(ge=0, le=60)
    jenis_kelamin: Literal["L", "P"]
    tinggi_ibu: Optional[float] = Field(None, ge=120, le=200)
    tinggi_ayah: Optional[float] = Field(None, ge=140, le=210)
    bmi_ibu: Optional[float] = Field(None, ge=13, le=45)
    ibu_umur_melahirkan: Optional[float] = Field(None, ge=14, le=50)
    ibu_sekolah: Optional[int] = Field(None, ge=0, le=5)
    ayah_sekolah: Optional[int] = Field(None, ge=0, le=5)
    perkotaan: Optional[int] = Field(None, ge=0, le=1)
    jumlah_ruang: Optional[float] = Field(None, ge=1, le=30)
    berat_lahir: Optional[float] = Field(None, ge=1.0, le=5.5)

@app.post("/predict")
def predict(x: InputAnak):
    return prediksi_risiko(**x.model_dump())