import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'

export default function WorkflowSection() {
  return (
    <Reveal>
      <Section id="workflow">
        <SectionHeading
          eyebrow="Workflow"
          title="How I approach development"
          description="A structured approach to building systems, focusing on clarity, scalability and practical use of AI tools."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <Card>
            <h3 className="text-xl font-semibold">1. Problem decomposition</h3>
            <p className="mt-4 text-zinc-400 leading-7">
              I break tasks into small, verifiable units: API, data model,
              UI layer and integration points before writing code.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">2. System design first</h3>
            <p className="mt-4 text-zinc-400 leading-7">
              I define architecture boundaries, API contracts and data flow
              before implementation to avoid rework.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">3. AI-assisted development</h3>
            <p className="mt-4 text-zinc-400 leading-7">
              I use AI for scaffolding, refactoring suggestions and
              exploring implementation variants, but always validate manually.
            </p>
          </Card>
        </div>
      </Section>
    </Reveal>
  )
}
