import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, CodeXml, Globe2, Mail, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { socials } from '../../data/personal'
import { SectionHeading } from '../common/SectionHeading'

const ContactForm = lazy(() => import('./ContactForm').then(module => ({ default: module.ContactForm })))

export function ContactSection() {
  const { t } = useTranslation()
  const formSlot = useRef<HTMLDivElement>(null)
  const [shouldLoadForm, setShouldLoadForm] = useState(false)

  useEffect(() => {
    const target = formSlot.current
    if (!target) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setShouldLoadForm(true)
        observer.disconnect()
      }
    }, { rootMargin: '260px' })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="section-shell section-block contact-section">
      <div className="contact-copy">
        <SectionHeading eyebrow={t('contact.label')} title={t('contact.title')} lead={t('contact.description')} />
        <div className="contact-details contact-links">
          <a href={socials.email}><Mail /><span><small>{t('contact.email')}</small>hamzaelasly01@gmail.com</span><ArrowRight /></a>
          <a href={socials.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /><span><small>{t('contact.whatsapp')}</small>+212 618 632 777</span><ArrowRight /></a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness /><span><small>{t('contact.linkedin')}</small>linkedin.com/in/hamza-el-asly</span><ArrowRight /></a>
          <a href={socials.github} target="_blank" rel="noreferrer"><CodeXml /><span><small>{t('contact.github')}</small>github.com/hamzaElAsly</span><ArrowRight /></a>
          <div className="contact-location"><Globe2 /><span><small>{t('contact.locationLabel')}</small>{t('contact.location')}</span></div>
        </div>
      </div>
      <div className="contact-form-slot" ref={formSlot}>
        {shouldLoadForm ? <Suspense fallback={<div className="contact-form contact-form-placeholder" aria-busy="true" />}><ContactForm /></Suspense> : <div className="contact-form contact-form-placeholder" aria-hidden="true" />}
      </div>
    </section>
  )
}
