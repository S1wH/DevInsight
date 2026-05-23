from fastapi import APIRouter, Depends, status, BackgroundTasks
from core.logger import get_logger
from schemas import ContactResponse, ContactRequest
from api.dependencies import get_contact_service
from services import ContactService


logger = get_logger(__name__)

contact_router = APIRouter(prefix='/contact', tags=['Contact'])


@contact_router.post('', status_code=status.HTTP_200_OK, response_model=ContactResponse)
async def proceed_contact_form(request: ContactRequest, background_tasks: BackgroundTasks,
    contact_service: ContactService = Depends(get_contact_service)
) -> ContactResponse:
    try:
        background_tasks.add_task(contact_service.proceed_contact_form, request)

        return ContactResponse(
            status='success',
            error_message=None
        )

    except Exception as e:
        logger.exception(e)

        return ContactResponse(
            status='error',
            error_message=str(e)
        )
