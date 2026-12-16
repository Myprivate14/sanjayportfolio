import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Labs from './components/Labs.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import {
  NetworkingProjects,
  CybersecurityProjects,
  ResearchPublications,
  AcademicProjects
} from './components/Projects.jsx'
import { Training, Volunteer } from './components/Experience.jsx'

export default function App() {
  /* modal = { project, items } — items lets the dialog offer
   * Prev / Next switching across the section it was opened from. */
  const [modal, setModal] = useState(null)
  const openProject = (project, items) => setModal({ project, items })

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <NetworkingProjects onOpen={openProject} />
        <CybersecurityProjects onOpen={openProject} />
        <AcademicProjects onOpen={openProject} />
        <Labs />
        <ResearchPublications />
        <Training />
        <Volunteer />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={modal ? modal.project : null}
        items={modal ? modal.items : null}
        onSelect={(p) => setModal((m) => (m ? { ...m, project: p } : m))}
        onClose={() => setModal(null)}
      />
    </>
  )
}
