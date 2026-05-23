import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'

export default function AboutSection() {
  return (
    <Reveal>
      <Section id="about">
        <SectionHeading
          eyebrow="About"
          title="Engineering focused on scalable systems and practical products."
          description="
            I build backend services, AI-powered workflows,
            realtime integrations and modern frontend applications
            with focus on maintainability and product quality.
          "
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <Card>
            <h3 className="text-xl font-semibold">
              Backend Development
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              Designing scalable APIs, async services,
              integrations and data pipelines using FastAPI
              and modern Python ecosystem.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">
              AI Integrations
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              Integrating AI APIs, automation tools
              and AI-assisted workflows into real applications.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">
              Frontend Architecture
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              Building responsive interfaces with focus
              on UX, performance and maintainable component systems.
            </p>
          </Card>
        </div>
      </Section>
    </Reveal>
  )
}