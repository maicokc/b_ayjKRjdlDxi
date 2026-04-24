'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { ArrowRight, X } from 'lucide-react'
import { useLanguage } from '@/app/LanguageContext'
import Image from 'next/image'

export default function Projects() {
  const { t } = useLanguage()
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const projects = [
    {
      title: t('projects.dataorg'),
      description: t('projects.dataorg_desc'),
      tags: ['Data Processing'],
      outcome: t('projects.dataorg_outcome'),
      images: []
    },
    {
      title: t('projects.uilayout'),
      description: t('projects.uilayout_desc'),
      tags: ['UI Design Image'],
      outcome: t('projects.uilayout_outcome'),
      images: [
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-24%20194513-15OtKn6S188oSmSPPAtMg4LoMARFKm.png',
          alt: 'Digital Exam System Landing Page'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-24%20194532-kd0LN8JU8KWDSM9RaQ2s0oVS5scQII.png',
          alt: 'Digital Exam System Mobile Interface'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-24%20194305-n5NVckwnPUNaLMuSO6ZPVtl1wE4x1N.png',
          alt: 'Digital Exam System UI Components'
        }
      ]
    },
    {
      title: t('projects.graphic'),
      description: t('projects.graphic_desc'),
      tags: ['Print Graphic Design'],
      outcome: t('projects.graphic_outcome'),
      images: [
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20Muhammad%20Amirul%20Ikhsan_page-0002-6AVSc8z264ZoBdF6cWUbG0OzRwXF8Q.jpg',
          alt: 'Logo Portfolio - Logos and Branding'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-ZF0OcBNZmdY2cNzsG8cvtwLZ0Sn6Gk.png',
          alt: 'AMRidz Company Flyer - Service Design'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Salinan%20dari%20%28ID%20CARD%20KKN%29%20Geometric%20Modern%20Company%20ID%20Card-aaQLNytcwlQOjFop9PbNTy8YBOBskN.png',
          alt: 'KKN ID Card - Student Identification Design'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20Muhammad%20Amirul%20Ikhsan_page-0001-4nE9mhx2ENXhlBEdTIfiqwXrkxkBAD.jpg',
          alt: 'Logo Portfolio - Organization Branding'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-PvvVofxLYroNJ9dTMh8WenMmIQiOPF.png',
          alt: 'Open Joki Data Statistics - Service Flyer'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Salinan%20dari%20Teal%20Modern%20Webinar%20%28Poster%20%28Landscape%29%29-8mDkkLDXWLJMpvPRvLzQ0U84ZJG1lz.png',
          alt: 'PPL 2023 Internship Program Poster'
        },
        {
          src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Selamat%20Datang%20tim%20Survei%20Kemenag%20Kota%20Padang.png-7s6rRr5IUSlirD5sQEwdvIvnigCeYV.jpeg',
          alt: 'Yayasan Siti Ajar Zen Activity Poster'
        }
      ]
    },
    {
      title: t('projects.aiworkflow'),
      description: t('projects.aiworkflow_desc'),
      tags: ['AI Tool Commands'],
      outcome: t('projects.aiworkflow_outcome'),
      images: []
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-2">{t('projects.title')}</h2>
            <div className="w-12 h-1 bg-primary rounded-full"></div>
          </div>
          <p className="text-sm text-foreground/60 italic hidden md:block">press column to display results</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <Card 
              key={idx} 
              onClick={() => project.images.length > 0 && setSelectedProject(idx)}
              className={`bg-card border border-border p-8 shadow-sm hover:shadow-md transition-all duration-300 group ${project.images.length > 0 ? 'cursor-pointer' : ''}`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                {project.images.length > 0 && (
                  <ArrowRight className="w-5 h-5 text-primary/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                )}
              </div>
              
              <p className="text-foreground/70 mb-6">{project.description}</p>
              
              <div className="mb-6">
                <p className="text-sm font-semibold text-secondary mb-3">{t('projects.keyresult')}:</p>
                <p className="text-foreground/80">{project.outcome}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="text-xs bg-primary/15 text-primary px-3 py-1 rounded-full border border-primary/30">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal for Project Images */}
      {selectedProject !== null && projects[selectedProject].images.length > 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
              <h3 className="text-2xl font-bold text-foreground">{projects[selectedProject].title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {projects[selectedProject].images.map((image, imgIdx) => (
                <div key={imgIdx} className="relative w-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={800}
                    className="w-full h-auto rounded-lg border border-border"
                    priority={imgIdx === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
