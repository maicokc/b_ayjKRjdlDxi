'use client'

import { useLanguage } from '@/app/LanguageContext'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export default function AboutMe() {
  const { t } = useLanguage()

  return (
    <section className="py-12 bg-background relative overflow-hidden">
      {/* Background Image on Right Half */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Desain%20tanpa%20judul.png-daSVzFyKj70pRDCvHE6AJto8FZ4dIB.jpeg"
          alt="Muhammad Amirul Ikhsan"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradient overlay to blend with content */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
            {/* Content */}
            <div>
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-sm font-medium text-primary mb-2">Muhammad Amirul Ikhsan</p>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                    Strategic Thinker in Tech & Research
                  </h2>
                </div>
                
                <p className="text-base text-foreground/70 leading-relaxed">
                  {t('about.intro')}
                </p>

                <p className="text-base text-foreground/70 leading-relaxed">
                  {t('about.approach')}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 flex-wrap">
                <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 text-sm font-medium">
                  {t('about.viewportfolio')}
                </Button>
                <Button 
                  variant="outline"
                  className="border-primary/50 text-foreground hover:bg-primary/10 px-6 py-2 text-sm font-medium"
                >
                  {t('about.contact')}
                </Button>
              </div>
            </div>

            {/* Mobile Profile Image */}
            <div className="md:hidden flex justify-center mt-6">
              <div className="relative w-64 h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Desain%20tanpa%20judul.png-daSVzFyKj70pRDCvHE6AJto8FZ4dIB.jpeg"
                  alt="Muhammad Amirul Ikhsan"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

        {/* Tagline */}
        <div className="mt-8 text-center">
          <p className="text-sm text-secondary italic font-medium">
            &quot;{t('about.tagline')}&quot;
          </p>
        </div>
      </div>
    </section>
  )
}
