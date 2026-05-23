import { useEffect, useState } from 'react'

const sections = ['hero', 'about', 'workflow', 'experience', 'projects', 'contact']

export function useActiveSection() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const handler = () => {
      let current = 'hero'

      sections.forEach((id) => {
        const el = document.getElementById(id)

        if (el) {
          const rect = el.getBoundingClientRect()

          if (rect.top <= 200) {
            current = id
          }
        }
      })

      setActive(current)
    }

    window.addEventListener('scroll', handler)
    handler()

    return () => window.removeEventListener('scroll', handler)
  }, [])

  return active
}
