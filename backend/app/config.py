from pydantic_settings import BaseSettings
import os

class Settings(BaseSettings):
    postgres_user: str = "postgres"
    postgres_password: str = "postgres"
    postgres_db: str = "order_management"
    postgres_host: str = "db"
    postgres_port: str = "5432"
    
    @property
    def database_url(self) -> str:
        railway_database_url = os.getenv("DATABASE_URL")
        if railway_database_url:
            return railway_database_url
        return f"postgresql://{self.postgres_user}:{self.postgres_password}@{self.postgres_host}:{self.postgres_port}/{self.postgres_db}"

settings = Settings()
