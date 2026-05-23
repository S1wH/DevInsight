from fastapi import APIRouter, Depends, status
from core.logger import get_logger
from schemas import AIExplanationResponse, AIExplanationRequest
from api.dependencies import get_ai_service
from services import AIService


logger = get_logger(__name__)
ai_router = APIRouter(prefix='/ai', tags=['AI'])


@ai_router.post('/explain', status_code=status.HTTP_200_OK, response_model=AIExplanationResponse)
async def explain_project(request: AIExplanationRequest, 
    ai_service: AIService = Depends(get_ai_service)
) -> AIExplanationResponse:
    try:
        result = await ai_service.get_project_explanation(request)
        
        return AIExplanationResponse(
            status='ok',
            explanation=result['explanation'],
            error_message=None
        )
        
    except Exception as e:
        logger.exception(e)

        return AIExplanationResponse(
            status='error',
            explanation=None,
            error_message=str(e)
        )
