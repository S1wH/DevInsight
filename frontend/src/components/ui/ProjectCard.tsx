import { useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { getAiExplanation } from '@/api/ai'
import { Loader2 } from 'lucide-react'

interface Props {
  project: {
    title: string
    description: string
    stack: string[]
    role: string
  }
}

export default function ProjectCard({ project }: Props) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState(false)
  const [open, setOpen] = useState(false)

  const handleExplain = async () => {
    try {
      setLoading(true)
      setError(false)

      const res = await getAiExplanation({
        title: project.title,
        description: project.description,
        role: project.role,
        stack: project.stack,
      })

      if (res?.summary) {
        setData(res)
        setOpen(true)
      }

    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <h3 className="text-xl font-semibold">
        {project.title}
      </h3>

      <p className="mt-4 text-zinc-400 leading-7">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="
              text-xs
              rounded-full
              border
              border-white/10
              bg-white/5
              px-3
              py-1
              text-zinc-400
            "
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-6 text-sm text-zinc-500">
        Role: {project.role}
      </p>

      <div className="mt-6">
        <Button
          variant="secondary"
          onClick={handleExplain}
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <Loader2
                size={16}
                className="animate-spin"
              />
              Generating...
            </div>
          ) : (
            'Explain with AI'
          )}
        </Button>

        {error && (
          <div
            className="
              mt-4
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
            Failed to generate AI explanation.
          </div>
        )}

        <Modal open={open} onClose={() => setOpen(false)}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              AI Explanation for {project.title}
            </h2>

            <button
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 text-sm text-zinc-300 leading-7">
            {loading && <p>Generating explanation...</p>}

            {!loading && error && (
              <p className="text-red-400">
                Failed to generate explanation
              </p>
            )}

          {!loading && !error && data?.summary && (
            <div>
              <p className="text-white font-semibold">
                {data.summary}
              </p>

              <ul className="mt-3 list-disc pl-5 text-zinc-300">
                {data.technicalInsights?.map((item: any, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              {data.developerResponsibilities && (
                <>
                  <p className="mt-4 text-zinc-400">
                    Responsibilities:
                  </p>
                  <ul className="list-disc pl-5 text-zinc-300">
                    {data.developerResponsibilities.map((item: any, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
          </div>
        </Modal>

      </div>
    </Card>
  )
}