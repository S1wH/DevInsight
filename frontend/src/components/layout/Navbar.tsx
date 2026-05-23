import { Menu } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'

const navItems = [
  { label: 'Hero', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Experience', href: '#experience'},
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const active = useActiveSection()

  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        border-b
        border-white/5
        bg-black/30
        backdrop-blur-xl
      "
    >
      <div
        className="
          mx-auto
          flex
          h-16
          max-w-7xl
          items-center
          justify-between
          px-6
          md:px-10
        "
      >

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '')
            const isActive = active === sectionId

            return (
              <a
                key={item.label}
                href={item.href}
                className={`
                  text-sm
                  transition-colors
                  relative
                  ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white'
                  }
                `}
              >
                {item.label}

                <span
                  className={`
                    absolute
                    -bottom-1
                    left-0
                    h-[2px]
                    w-full
                    bg-cyan-400
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? 'opacity-100 scale-x-100'
                        : 'opacity-0 scale-x-0'
                    }
                  `}
                />
              </a>
            )
          })}
        </nav>

        <button
          className="
            flex
            items-center
            justify-center
            text-zinc-400
            md:hidden
          "
        >
          <Menu size={20} />
        </button>
      </div>
    </header>
  )
}