import { Loader2, Sparkles } from 'lucide-react'

interface Props {
  loading: boolean
  error?: boolean
  data?: {
    summary: string
    technicalInsights: string[]
    developerResponsibilities?: string[]
  }
}

export default function AIResult({
  loading,
  error,
  data,
}: Props) {
  if (loading) {
    return (
      <div
        className="
          mt-6
          flex
          items-center
          gap-2
          text-sm
          text-zinc-400
        "
      >
        <Loader2
          size={16}
          className="animate-spin"
        />

        Generating AI explanation...
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="
          mt-6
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
    )
  }

  if (!data) return null

  return (
    <div
      className="
        mt-6
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        p-6
        backdrop-blur-sm
      "
    >
      <div className="flex items-center gap-2">
        <Sparkles
          size={16}
          className="text-cyan-400"
        />

        <span
          className="
            text-xs
            uppercase
            tracking-[0.2em]
            text-cyan-400
          "
        >
          AI Analysis
        </span>
      </div>

      <p
        className="
          mt-4
          leading-7
          text-zinc-300
        "
      >
        {data.summary}
      </p>

      <div className="mt-6">
        <h4
          className="
            text-sm
            font-medium
            text-white
          "
        >
          Technical Insights
        </h4>

        <ul className="mt-3 space-y-3">
          {data.technicalInsights.map((item, idx) => (
            <li
              key={idx}
              className="
                flex
                gap-3
                text-sm
                leading-6
                text-zinc-400
              "
            >
              <span className="text-cyan-400">
                →
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {data.developerResponsibilities &&
        data.developerResponsibilities.length > 0 && (
          <div className="mt-8">
            <h4
              className="
                text-sm
                font-medium
                text-white
              "
            >
              Developer Responsibilities
            </h4>

            <ul className="mt-3 space-y-3">
              {data.developerResponsibilities.map(
                (item, idx) => (
                  <li
                    key={idx}
                    className="
                      flex
                      gap-3
                      text-sm
                      leading-6
                      text-zinc-400
                    "
                  >
                    <span className="text-cyan-400">
                      •
                    </span>

                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        )}
    </div>
  )
}