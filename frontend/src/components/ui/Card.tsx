import { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface Props {
  children: ReactNode
  className?: string
}

export default function Card({
  children,
  className,
}: Props) {
  return (
    <div
      className={cn(
        `
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-8
        backdrop-blur-sm
        transition-all
        duration-300
        hover:border-cyan-400/20
        hover:bg-white/[0.05]
        hover:translate-y-[-2px]
        hover:shadow-lg
        hover:shadow-cyan-500/5
        active:scale-[0.98]
        `,
        className
      )}
    >
      {children}
    </div>
  )
}
