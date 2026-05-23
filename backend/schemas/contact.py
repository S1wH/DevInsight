from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class ContactRequest(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr
    phone: str = Field(min_length=5)
    comment: str = Field(min_length=10)


class ContactResponse(BaseModel):
    status: str
    error_message: Optional[str]
