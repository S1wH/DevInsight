import axios from 'axios'

export interface AiRequest {
  title: string
  description: string
  role: string
  stack: string[]
}

export interface AiExplanation {
  summary: string
  technicalInsights: string[]
  developerResponsibilities?: string[]
}

interface AiApiResponse {
  status: string
  explanation: AiExplanation
  error_message?: string | null
}

export async function getAiExplanation(
  data: AiRequest
): Promise<AiExplanation> {
  const requestUrl =
    `http://${import.meta.env.VITE_BACKEND_HOST}` +
    `:${import.meta.env.VITE_BACKEND_PORT}` +
    `/api/ai/explain`

  try {
    const response = await axios.post<AiApiResponse>(
      requestUrl,
      data
    )

    if (response.data.status !== 'ok') {
      throw new Error(
        response.data.error_message ||
        'Failed to generate AI explanation'
      )
    }

    if (!response.data.explanation) {
      throw new Error(
        'AI explanation is missing'
      )
    }

    return response.data.explanation

  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.detail ||
        error.response?.data?.error_message ||
        'Failed to generate AI explanation'
      )
    }

    throw error
  }
}