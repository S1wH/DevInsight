import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Loader2 } from 'lucide-react'

import {
  contactSchema,
  ContactFormData,
} from '@/lib/schemas/ContactSchema'

import { sendContactForm } from '@/api/contact'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function ContactSection() {
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  useEffect(() => {
    if (
      status !== 'success' &&
      status !== 'error'
    ) {
      return
    }

    const timer = setTimeout(() => {
      setStatus('idle')
    }, 5000)

    return () => clearTimeout(timer)

  }, [status])

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    if (status === 'loading') return

    try {
      setStatus('loading')

      await sendContactForm(data)

      reset()
      clearErrors()

      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Reveal>
      <Section id="contact">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s work together"
          description="Send a message and I’ll get back to you."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-10">
          <Card>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <input
                {...register('name')}
                disabled={status === 'loading'}
                placeholder="Name"
                className={`
                  w-full
                  rounded-xl
                  border
                  bg-white/5
                  px-4
                  py-3
                  outline-none
                  transition-colors
                  ${
                    errors.name
                      ? 'border-red-400'
                      : 'border-white/10 focus:border-cyan-400/40'
                  }
                `}
              />
              {errors.name && (
                <p className="text-sm text-red-400">
                  {errors.name.message}
                </p>
              )}

              <input
                {...register('email')}
                disabled={status === 'loading'}
                placeholder="Email"
                className={`
                  w-full
                  rounded-xl
                  border
                  bg-white/5
                  px-4
                  py-3
                  outline-none
                  transition-colors
                  ${
                    errors.email
                      ? 'border-red-400'
                      : 'border-white/10 focus:border-cyan-400/40'
                  }
                `}
              />
              {errors.email && (
                <p className="text-sm text-red-400">
                  {errors.email.message}
                </p>
              )}

              <input
                {...register('phone')}
                disabled={status === 'loading'}
                placeholder="Phone"
                className={`
                  w-full
                  rounded-xl
                  border
                  bg-white/5
                  px-4
                  py-3
                  outline-none
                  transition-colors
                  ${
                    errors.phone
                      ? 'border-red-400'
                      : 'border-white/10 focus:border-cyan-400/40'
                  }
                `}
              />
              {errors.phone && (
                <p className="text-sm text-red-400">
                  {errors.phone.message}
                </p>
              )}

              <textarea
                {...register('comment')}
                disabled={status === 'loading'}
                placeholder="Message"
                className={`
                  w-full
                  rounded-xl
                  border
                  bg-white/5
                  px-4
                  py-3
                  outline-none
                  transition-colors
                  ${
                    errors.comment
                      ? 'border-red-400'
                      : 'border-white/10 focus:border-cyan-400/40'
                  }
                `}
              />
              {errors.comment && (
                <p className="text-sm text-red-400">
                  {errors.comment.message}
                </p>
              )}

              <Button
                type="submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <div className="flex items-center gap-2">
                    <Loader2
                      size={16}
                      className="animate-spin"
                    />
                    Sending...
                  </div>
                ) : (
                  'Send Message'
                )}
              </Button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="
                      rounded-xl
                      border
                      border-green-500/20
                      bg-green-500/10
                      px-4
                      py-3
                      text-sm
                      text-green-300
                    "
                  >
                    Message sent successfully.
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="
                      rounded-xl
                      border
                      border-red-500/20
                      bg-red-500/10
                      px-4
                      py-3
                      text-sm
                      text-red-300
                    "
                  >
                    Failed to send message.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Card>

          <div className="text-zinc-400 leading-7">
            <p className="mb-4">
              I usually respond within 24 hours.
            </p>

            <p className="mb-4">
              Open for backend, frontend and AI-related projects.
            </p>

            <p>
              Prefer structured APIs, clean architecture
              and practical AI integrations.
            </p>
          </div>
        </div>
      </Section>
    </Reveal>
  )
}
