from pydantic import BaseModel
from typing import Optional


class AIExplanation(BaseModel):
    summary: str
    technicalInsights: list[str]
    developerResponsibilities: Optional[list[str]] = None


class AIExplanationRequest(BaseModel):
    title: str
    description: str
    stack: list[str]
    role: str


class AIExplanationResponse(BaseModel):
    status: str
    explanation: Optional[AIExplanation]
    error_message: Optional[str]
