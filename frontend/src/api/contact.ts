import axios from 'axios'
import { ContactFormData } from '@/lib/schemas/ContactSchema'

interface ContactResponse {
  status: string
  error_message: string | null
}

export async function sendContactForm(data: ContactFormData) {
  const requestUrl = 
    `http://${import.meta.env.VITE_BACKEND_HOST}` +
    `:${import.meta.env.VITE_BACKEND_PORT}` +
    `/api/contact`
  try {
    const response = await axios.post<ContactResponse>(
      requestUrl,
      data
    )

    if (response.data.status !== 'success' && response.data.error_message) {
      throw new Error(response.data.error_message)
    }

    return response.data

  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.detail ||
        'Failed to send message'
      )
    }

    throw error
  }
}