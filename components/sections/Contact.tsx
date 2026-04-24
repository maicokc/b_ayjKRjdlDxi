'use client'

import { Mail, Phone, MapPin, Linkedin, Instagram, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/app/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ihsanh0508@gmail.com',
      href: 'mailto:ihsanh0508@gmail.com'
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '+62822 8796 2620',
      href: 'https://wa.me/6282287962620'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Indonesia',
      href: '#'
    }
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/muhammad-amirul-ikhsan-b783bb1b8'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/amri_hsan05/'
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">{t('contact.title')}</h2>
          <div className="w-12 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              {t('contact.message')}
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <a
                    key={idx}
                    href={info.href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="mt-1 p-3 bg-primary/15 rounded-lg group-hover:bg-primary/25 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/50 font-medium">{info.label}</p>
                      <p className="text-lg text-foreground group-hover:text-primary transition-colors">{info.value}</p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-6">{t('contact.social')}</h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, idx) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={idx}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all group"
                    >
                      <Icon className="w-5 h-5 text-primary group-hover:text-secondary transition-colors" />
                      <span className="text-foreground group-hover:text-primary transition-colors">{link.label}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/15 to-secondary/15 border border-primary/30 rounded-lg p-8 mt-8">
              <p className="text-foreground/70 mb-6">
                {t('contact.description')}
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                {t('contact.button')}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-border text-center">
          <p className="text-foreground/50 text-sm">
            {t('contact.copyright')}
          </p>
          <p className="text-secondary italic mt-2">
            {t('contact.tagline')}
          </p>
        </div>
      </div>
    </section>
  )
}
