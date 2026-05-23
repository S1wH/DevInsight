import { motion } from 'framer-motion'
import Section from '@/components/layout/Section'
import Badge from '@/components/ui/Badge'

export default function HeroSection() {
  const stack = [
    'FastAPI',
    'PostgreSQL',
    'Django',
    'React',
    'TypeScript',
    'OpenAI API',
    'Docker',
    'Redis',
    'Celery',
    'Git'
  ]

  return (
    <Section id="hero" className="flex min-h-screen items-center">
      <div className="relative max-w-5xl">

        <div
          className="
            absolute
            -top-32
            left-0
            h-72
            w-72
            rounded-full
            bg-cyan-500/10
            blur-3xl
          "
        />
        <div className="relative z-10">
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="
                mb-6
                text-sm
                uppercase
                tracking-[0.3em]
                text-zinc-500
                "
            >
                Fullstack Developer
            </motion.p>

            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="
                text-5xl
                font-semibold
                leading-tight
                tracking-tight
                md:text-7xl
                "
            >
                Building scalable backend systems,
                AI-assisted workflows and modern web applications.
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="
                mt-8
                max-w-2xl
                text-lg
                leading-8
                text-zinc-400
                "
            >
                Focused on backend architecture,
                AI integrations, realtime systems
                and production-ready frontend development.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mt-10 flex flex-wrap gap-3"
            >
                {stack.map((item) => (
                <Badge key={item}>
                    {item}
                </Badge>
                ))}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mt-10 flex flex-wrap gap-4"
            >
            </motion.div>
        </div>
      </div>
    </Section>
  )
}