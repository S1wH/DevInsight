from fastapi import APIRouter
from .ai import ai_router
from .contact import contact_router


api_router = APIRouter()

api_router.include_router(ai_router, prefix='/api')
api_router.include_router(contact_router, prefix='/api')
