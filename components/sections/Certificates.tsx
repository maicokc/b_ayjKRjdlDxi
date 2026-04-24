'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/LanguageContext'
import { Card } from '@/components/ui/card'
import { Award, X } from 'lucide-react'
import Image from 'next/image'

export default function Certificates() {
  const { t } = useLanguage()
  const [selectedCert, setSelectedCert] = useState<number | null>(null)

  const certificates = [
    {
      title: t('certificates.bnsp'),
      issuer: t('certificates.bnsp_issuer'),
      description: t('certificates.bnsp_desc'),
      image: {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.%20BNSP%20AI%20Data%20Processing-Sd5oBrvFAOvxASRaepwOo8yg28dIii.jpeg',
        alt: 'BNSP AI Competency Certificate'
      }
    },
    {
      title: t('certificates.iaia'),
      issuer: t('certificates.iaia_issuer'),
      description: t('certificates.iaia_desc'),
      image: {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.%20AI%20Data%20Processing-mIO3gTKEFO7OFVvkQVUXq4Tn0QzFqD.jpg',
        alt: 'IAIA AI Training Certificate'
      }
    },
    {
      title: t('certificates.mentor'),
      issuer: t('certificates.mentor_issuer'),
      description: t('certificates.mentor_desc'),
      image: {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.%20mentors%20teachers%20of%20graphic%20design-JnvITLeuDZ7JL5P6BYIMs5c6NpfHS7.png',
        alt: 'Graphic Design Mentor Certificate'
      }
    },
    {
      title: t('certificates.hackathon'),
      issuer: t('certificates.hackathon_issuer'),
      description: t('certificates.hackathon_desc'),
      image: {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.%20Game%20Creation%20%28VIsual%20Game%29-y69TmsLNIRK0zGfDDKqYmsJuSigKJi.jpg',
        alt: 'Cybertech 2025 Hackathon Certificate'
      }
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t('certificates.title')}</h2>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((cert, idx) => (
            <Card 
              key={idx} 
              onClick={() => setSelectedCert(idx)}
              className="bg-card border border-border p-8 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary/15 rounded-lg flex-shrink-0">
                  <Award className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{cert.title}</h3>
                  <p className="text-sm font-medium text-primary">{cert.issuer}</p>
                </div>
              </div>
              
              <p className="text-foreground/70 text-sm leading-relaxed">{cert.description}</p>
              <p className="text-xs text-primary/60 mt-4 italic">Click to view certificate</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal for Certificate Image */}
      {selectedCert !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
              <h3 className="text-2xl font-bold text-foreground">{certificates[selectedCert].title}</h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>
            
            <div className="p-6">
              <Image
                src={certificates[selectedCert].image.src}
                alt={certificates[selectedCert].image.alt}
                width={1200}
                height={900}
                className="w-full h-auto rounded-lg border border-border"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
