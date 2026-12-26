from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=(".env", "../../.env"), extra="ignore")

    ai_host: str = "0.0.0.0"
    ai_port: int = 8000
    ai_env: str = "development"


settings = Settings()
