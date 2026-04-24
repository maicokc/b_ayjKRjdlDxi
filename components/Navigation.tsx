'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/LanguageContext'
import { Sun, Moon } from 'lucide-react'

interface NavigationProps {
  scrollToSection: (ref: React.RefObject<HTMLDivElement>) => void
  refs: {
    aboutRef: React.RefObject<HTMLDivElement>
    skillsRef: React.RefObject<HTMLDivElement>
    projectsRef: React.RefObject<HTMLDivElement>
    experienceRef: React.RefObject<HTMLDivElement>
    certificatesRef: React.RefObject<HTMLDivElement>
    contactRef: React.RefObject<HTMLDivElement>
  }
}

export default function Navigation({ scrollToSection, refs }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage, theme, setTheme, t } = useLanguage()

  const navItems = [
    { label: t('nav.about'), ref: refs.aboutRef },
    { label: t('nav.skills'), ref: refs.skillsRef },
    { label: t('nav.projects'), ref: refs.projectsRef },
    { label: t('nav.experience'), ref: refs.experienceRef },
    { label: t('nav.certificates'), ref: refs.certificatesRef },
    { label: t('nav.contact'), ref: refs.contactRef },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-lg font-semibold text-primary cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Spesialis AI
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.ref)}
                className="text-sm text-foreground/70 hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme & Language Toggle */}
          <div className="hidden md:flex gap-2 items-center">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'bright' ? 'dark' : 'bright')}
              className={`p-2 rounded transition-colors ${
                theme === 'bright'
                  ? 'bg-primary text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
              title={theme === 'bright' ? 'Switch to Dark Mode' : 'Switch to Bright Mode'}
            >
              {theme === 'bright' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Language Toggle */}
            <div className="flex gap-3">
              <button
                onClick={() => setLanguage('id')}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  language === 'id'
                    ? 'bg-primary text-white'
                    : 'bg-secondary/20 text-foreground hover:bg-secondary/30'
                }`}
              >
                ID
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  language === 'en'
                    ? 'bg-primary text-white'
                    : 'bg-secondary/20 text-foreground hover:bg-secondary/30'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className={`w-full h-0.5 bg-foreground transition-all ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-full h-0.5 bg-foreground transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-full h-0.5 bg-foreground transition-all ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  scrollToSection(item.ref)
                  setIsOpen(false)
                }}
                className="block w-full text-left px-0 py-3 text-sm text-foreground/70 hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
            
            {/* Mobile Theme & Language Toggle */}
            <div className="py-3 border-t border-border mt-3 space-y-3">
              {/* Mobile Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'bright' ? 'dark' : 'bright')}
                className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded transition-colors ${
                  theme === 'bright'
                    ? 'bg-primary text-white'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {theme === 'bright' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span className="text-sm font-medium">{theme === 'bright' ? 'Bright Mode' : 'Dark Mode'}</span>
              </button>

              {/* Mobile Language Toggle */}
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage('id')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded transition-colors ${
                    language === 'id'
                      ? 'bg-primary text-white'
                      : 'bg-secondary/20 text-foreground hover:bg-secondary/30'
                  }`}
                >
                  ID
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`flex-1 px-3 py-2 text-sm font-medium rounded transition-colors ${
                    language === 'en'
                      ? 'bg-primary text-white'
                      : 'bg-secondary/20 text-foreground hover:bg-secondary/30'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
