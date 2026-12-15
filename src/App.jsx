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
  const [modalProject, setModalProject] = useState(null)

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
        <NetworkingProjects onOpen={setModalProject} />
        <CybersecurityProjects onOpen={setModalProject} />
        <Labs />
        <ResearchPublications />
        <AcademicProjects onOpen={setModalProject} />
        <Training />
        <Volunteer />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </>
  )
}
