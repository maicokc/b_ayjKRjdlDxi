'use client'

import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/app/LanguageContext'

interface HeroProps {
  scrollToAbout: () => void
}

export default function Hero({ scrollToAbout }: HeroProps) {
  const { t } = useLanguage()

  return (
    <section className="min-h-screen bg-gradient-to-br from-primary/15 via-background to-secondary/15 flex items-center justify-center pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-8 items-start">
          <div>
            <p className="text-secondary text-sm font-medium mb-4">{t('hero.welcome')}</p>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              Muhammad Amirul <span className="text-primary">Ikhsan</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 mb-6">
              {t('hero.role')}
            </p>
            <p className="text-base md:text-lg text-foreground/60 max-w-2xl leading-relaxed mb-8">
              {t('hero.description')}
            </p>
            <div className="flex gap-4 flex-wrap">
              <Button 
                onClick={scrollToAbout}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-base"
              >
                {t('hero.explore')}
              </Button>
              <Button 
                variant="outline"
                className="border-primary/50 text-foreground hover:bg-primary/10 px-8 py-6 text-base"
              >
                {t('hero.cv')}
              </Button>
            </div>
          </div>

          <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-primary/50" />
          </div>
        </div>
      </div>
    </section>
  )
}
