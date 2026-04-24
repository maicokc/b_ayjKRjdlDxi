'use client'

import { useRef } from 'react'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import AboutMe from '@/components/sections/AboutMe'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Certificates from '@/components/sections/Certificates'
import Contact from '@/components/sections/Contact'
import Navigation from '@/components/Navigation'

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const experienceRef = useRef<HTMLDivElement>(null)
  const certificatesRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation scrollToSection={scrollToSection} refs={{ aboutRef, skillsRef, projectsRef, experienceRef, certificatesRef, contactRef }} />
      <Hero scrollToAbout={() => scrollToSection(aboutRef)} />
      <div ref={aboutRef}>
        <AboutMe />
      </div>
      <div ref={skillsRef}>
        <Skills />
      </div>
      <div ref={projectsRef}>
        <Projects />
      </div>
      <div ref={experienceRef}>
        <Experience />
      </div>
      <div ref={certificatesRef}>
        <Certificates />
      </div>
      <div ref={contactRef}>
        <Contact />
      </div>
    </div>
  )
}
