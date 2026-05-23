from services import AIService, ContactService


def get_ai_service() -> AIService:
    """Dependency для AIService"""
    return AIService()


def get_contact_service() -> ContactService:
    return ContactService()
