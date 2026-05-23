from pydantic_settings import BaseSettings
from fastapi_mail import ConnectionConfig


class Settings(BaseSettings):
    APP_HOST: str
    APP_PORT: int
    DEBUG: bool = True
    
    MAIL_USERNAME: str
    MAIL_PASSWORD: str
    MAIL_PORT: int
    
    DEEPSEEK_API_KEY: str
        
    class Config:
        env_file = '.env'
        case_sensitive = True


settings = Settings()
