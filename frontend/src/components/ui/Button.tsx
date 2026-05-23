import { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export default function Button({
  children,
  variant = 'primary',
  className,
  ...props
}: Props) {
  return (
    <button
      className={cn(
        `
        inline-flex
        items-center
        justify-center
        rounded-2xl
        px-6
        py-3
        text-sm
        font-medium
        transition-all
        duration-300
        cursor-pointer
        `,
        variant === 'primary' &&
          `
          bg-cyan-400/10
          border
          border-cyan-400/20
          text-cyan-300
          hover:bg-cyan-400/20
          `,
        variant === 'secondary' &&
          `
          bg-white/5
          border
          border-white/10
          text-white
          hover:bg-white/10
          `,
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
