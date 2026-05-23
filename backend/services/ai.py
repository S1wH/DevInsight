import json
import asyncio
from typing import Optional
from openai import OpenAI
from schemas import AIExplanationRequest
from core.config import settings
from core.logger import get_logger
from core.utils import clean_json_response


logger = get_logger(__name__)


class AIService:
    def __init__(self) -> None:
        self.client = OpenAI(
            api_key=settings.DEEPSEEK_API_KEY,
            base_url="https://api.deepseek.com"
        )
    
    async def generate_response(self, prompt: str, system_message: Optional[str] = None,
        temperature: float = 0.5, max_tokens: int = 700, timeout: float = 25.0
    ) -> str:
        def _sync_call() -> str:
            messages = []
            if system_message:
                messages.append({'role': 'system', 'content': system_message})

            messages.append({'role': 'user', 'content': prompt})

            response = self.client.chat.completions.create(
                model='deepseek-chat',
                messages=messages,
                temperature=temperature,
                max_tokens=max_tokens,
            )
            if response.choices[0].message.content:
                return response.choices[0].message.content
            else:
                return ''

        try:
            return await asyncio.wait_for(
                asyncio.to_thread(_sync_call),
                timeout=timeout
            )

        except asyncio.TimeoutError:
            logger.warning('DeepSeek timeout')
            raise TimeoutError('DeepSeek API timeout')

        except Exception as e:
            logger.error(f'DeepSeek error: {e}')
            raise Exception(f'DeepSeek API error: {str(e)}')
     
    async def get_project_explanation(self, request: AIExplanationRequest) -> dict[str, str]:
        try:
            prompt = f'''
                Project title:
                {request.title}

                Description:
                {request.description}

                Technology stack:
                {request.stack}

                Developer role:
                {request.role}

                Explain:
                1. What kind of system this is
                2. What engineering problems it solves
                3. Important architectural decisions
                4. Why the chosen stack fits the task
                5. What the developer likely implemented personally
                
                Give no more than 7-8 short sentences
            '''
            
            system_message = '''
                You are a senior software engineer reviewing a developer portfolio project.

                Your task is to explain the project from an engineering perspective.

                Focus on:
                - architecture
                - scalability
                - backend/frontend interaction
                - API design
                - technical decisions
                - AI integrations
                - performance considerations
                - developer responsibilities

                Avoid:
                - marketing language
                - generic praise
                - vague descriptions
                - buzzwords without explanation

                Your response must:
                - sound technical and professional
                - be concise but informative
                - explain WHY decisions matter
                - use real software engineering terminology

                Return JSON only.

                Format:
                {
                "summary": "...",
                "technicalInsights": [
                    "...",
                    "...",
                    "..."
                ],
                "developerResponsibilities": [
                    "...",
                    "...",
                    "..."
                ]
                }
            '''
            
            result = await self.generate_response(
                prompt=prompt,
                system_message=system_message,
            )
            return {
                'explanation': json.loads(clean_json_response(result))
            }
            
        except Exception as e:
            logger.exception(e)
            raise e
