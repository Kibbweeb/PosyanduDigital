from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parents[2]   # .../backend


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BACKEND_DIR / ".env", extra="ignore")

    APP_ENV: str = "development"
    ALLOWED_ORIGINS: str = "http://localhost:5173"
    MODEL_PATH: str = "../models/model_stunting_v2.joblib"

    SUPABASE_URL: str = ""
    SUPABASE_ANON_KEY: str = ""
    SUPABASE_SERVICE_ROLE_KEY: str = ""
    SUPABASE_JWT_SECRET: str = ""

    @property
    def model_path(self) -> Path:
        p = Path(self.MODEL_PATH)
        return p if p.is_absolute() else (BACKEND_DIR / p).resolve()


settings = Settings()