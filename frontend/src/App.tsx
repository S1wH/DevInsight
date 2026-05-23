import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/sections/HeroSection'
import AboutSection from './sections/AboutSection'
import WorkflowSection from '@/sections/WorkflowSection'
import ProjectsSection from './sections/ProjectsSection'
import ContactSection from '@/sections/ContactSection'
import ExperienceSection from './sections/Experience'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <WorkflowSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  )
}