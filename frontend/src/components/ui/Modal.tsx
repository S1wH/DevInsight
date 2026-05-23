import { ReactNode  } from 'react'
import { createPortal } from 'react-dom'

interface Props {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export default function Modal({ open, onClose, children }: Props) {
  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="
        relative
        w-full
        max-w-5xl
        max-h-[80vh]
        overflow-y-auto
        rounded-3xl
        border
        border-white/10
        bg-zinc-900
        p-6
        shadow-2xl
      ">
        {children}
      </div>
    </div>,
    document.body
  )
}