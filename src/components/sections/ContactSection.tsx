import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight, Globe2, MessageCircle } from 'lucide-react'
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
        <SectionHeading eyebrow="06" title={t('contact.title')} lead={t('contact.description')} />
        <a className="contact-email" href={socials.email}>hamzaelasly01@gmail.com <ArrowRight size={18} /></a>
        <div className="contact-details"><span><Globe2 /> {t('contact.location')}</span><a href={socials.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /> +212 618 632 777</a></div>
      </div>
      <div className="contact-form-slot" ref={formSlot}>
        {shouldLoadForm ? <Suspense fallback={<div className="contact-form contact-form-placeholder" aria-busy="true" />}><ContactForm /></Suspense> : <div className="contact-form contact-form-placeholder" aria-hidden="true" />}
      </div>
    </section>
  )
}
