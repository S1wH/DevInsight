import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.email('Invalid email'),
  phone: z.string().min(5, 'Invalid phone'),
  comment: z.string().min(10, 'Message is too short'),
})

export type ContactFormData = z.infer<typeof contactSchema>
