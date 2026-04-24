'use client'

import { Card } from '@/components/ui/card'
import { useLanguage } from '@/app/LanguageContext'

export default function Experience() {
  const { t } = useLanguage()

  const experiences = [
    {
      title: t('experience.aispecialist'),
      company: t('experience.freelance'),
      period: t('experience.present'),
      description: [
        'Managed and organized administrative documents into structured systems',
        'Cleaned and validated datasets for consistency and usability',
        'Designed simple UI layouts and visual materials for digital use',
        'Utilized AI tools to assist in drafting, structuring, and improving workflow efficiency'
      ]
    },
    {
      title: t('experience.licensing'),
      company: t('experience.regulatory'),
      period: t('experience.previous'),
      description: [
        'Assisted in handling business permits and administrative requirements',
        'Managed documentation and submission processes',
        'Ensured compliance with regulatory standards'
      ]
    },
    {
      title: t('experience.designer'),
      company: t('experience.design'),
      period: t('experience.previous'),
      description: [
        'Created visual designs for print and digital needs',
        'Handled layout design, branding materials, and production preparation',
        'Operated design tools (Canva, CorelDRAW, Adobe Suite)'
      ]
    },
    {
      title: t('experience.operations'),
      company: t('experience.catering'),
      period: t('experience.previous'),
      description: [
        'Assisted in event preparation and logistics management',
        'Diagnosed and repaired devices (mobile phones, computers, motorcycles)',
        'Performed maintenance and troubleshooting'
      ]
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t('experience.title')}</h2>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <Card key={idx} className="bg-card border border-border p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-8 mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium mt-2">{exp.company}</p>
                </div>
                <p className="text-sm text-foreground/50 whitespace-nowrap">{exp.period}</p>
              </div>
              
              <ul className="space-y-2">
                {exp.description.map((point, pointIdx) => (
                  <li key={pointIdx} className="flex gap-3 text-foreground/70">
                    <span className="text-secondary mt-1">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
