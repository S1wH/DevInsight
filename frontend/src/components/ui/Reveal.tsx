import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { useReveal } from '@/hooks/useReveal'

interface Props {
  children: ReactNode
}

export default function Reveal({ children }: Props) {
  const { ref, isInView } = useReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
