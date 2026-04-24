'use client'

import { Card } from '@/components/ui/card'
import { useLanguage } from '@/app/LanguageContext'

export default function Skills() {
  const { t } = useLanguage()

  const skillCategories = [
    {
      title: t('admin'),
      skills: [
        'Document Management',
        'Workflow Organization',
        'Regulatory Compliance',
        'Administrative Systems',
        'File Standardization'
      ]
    },
    {
      title: t('data'),
      skills: [
        'Data Cleaning & Validation',
        'Data Processing',
        'Basic Data Analysis',
        'Dataset Organization',
        'Format Standardization'
      ]
    },
    {
      title: t('design'),
      skills: [
        'UI/UX Design',
        'Figma',
        'Adobe XD',
        'Wireframing',
        'Visual Design',
        'Print Design',
        'Canva',
        'CorelDRAW'
      ]
    },
    {
      title: t('aitools'),
      skills: [
        'AI Tools & Prompting',
        'ChatGPT',
        'Structured Prompting',
        'AI-Assisted Workflows',
        'Content Structuring',
        'Microsoft Excel',
        'Spreadsheet Tools'
      ]
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t('skills.title')}</h2>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <Card key={idx} className="bg-card border border-border p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="bg-primary/15 text-black dark:text-white px-4 py-2 rounded-full text-sm font-medium border border-primary/30 hover:border-primary/70 hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
