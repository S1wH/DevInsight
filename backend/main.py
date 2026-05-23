import uvicorn
from fastapi import FastAPI
from core.config import settings
from core.middleware import add_middleware
from api.routes import api_router


app = FastAPI()
add_middleware(app)

app.include_router(api_router)


if __name__ == '__main__':
    uvicorn.run(
        'main:app',
        host=settings.APP_HOST,
        port=settings.APP_PORT,
        reload=settings.DEBUG
    )
