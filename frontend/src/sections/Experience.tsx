import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import { experience } from '@/data/experience'

export default function ExperienceSection() {
  return (
    <Reveal>
      <Section id="experience">
        <SectionHeading
          eyebrow="Experience"
          title="My work experience"
          description="Experience building backend systems, scalable APIs, and production-grade services in enterprise and financial environments."
        />

        <div className="mt-16 space-y-6">
          {experience.map((item: any, index: number) => (
            <Card key={index}>
              <div className="flex flex-col gap-2">

                <h3 className="text-xl font-semibold">
                  {item.role}
                </h3>

                <p className="text-sm text-zinc-500">
                  {item.period}
                </p>

                <p className="text-zinc-400 mt-2">
                  {item.summary}
                </p>

                <div className="mt-4">
                  <p className="text-sm font-medium text-zinc-300">
                    Key responsibilities:
                  </p>

                  <ul className="mt-2 space-y-1 text-sm text-zinc-400 list-disc pl-5">
                    {item.responsibilities.map((r: any, i: number) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

              </div>
            </Card>
          ))}
        </div>
      </Section>
    </Reveal>
  )
}