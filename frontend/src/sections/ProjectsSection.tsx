import Section from '@/components/layout/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ui/ProjectCard'
import Reveal from '@/components/ui/Reveal'
import { projects } from '@/data/projects'

export default function ProjectsSection() {
  return (
    <Reveal>
      <Section id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="A mix of backend systems, tooling and AI integrations."
          />

        <div className="mt-16 grid gap-6 md:grid-cols-3 items-stretch">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </Section>
    </Reveal>
  )
}