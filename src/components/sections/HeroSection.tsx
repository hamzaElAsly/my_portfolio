import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, BrainCircuit, CodeXml, Mail, MessageCircle, Send, BriefcaseBusiness } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { socials } from '../../data/personal'

type HeroSectionProps = { lang: 'fr' | 'en'; reducedMotion: boolean | null }

export function HeroSection({ lang, reducedMotion }: HeroSectionProps) {
  const { t } = useTranslation()

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse" />{t('hero.eyebrow')}</div>
        <motion.h1 initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : .65 }}>Hamza<br /><span>El Asly</span></motion.h1>
        <h2>{t('hero.role')}</h2>
        <p>{t('hero.description')}</p>
        <div className="hero-actions">
          <a className="button" href={`/${lang}#projects`}>{t('hero.projects')} <ArrowRight size={17} /></a>
          <a className="button button-ghost" href={socials.email}>{t('hero.contact')} <Send size={16} /></a>
        </div>
        <div className="social-row">
          <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml /></a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness /></a>
          <a href={socials.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
          <a href={socials.email} aria-label="Email"><Mail /></a>
          <span className="location">{t('hero.location')}</span>
        </div>
      </div>
      <div className="hero-art" aria-label={t('hero.avatarAlt')} role="img">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="avatar-glow" />
        <div className="avatar"><div className="hood" /><div className="head"><div className="hair" /><div className="glasses"><i /><i /></div><div className="face-line" /></div><div className="neck" /><div className="hoodie"><span>HEA</span></div><div className="headphones"><i /><b /></div></div>
        <div className="float-chip chip-code">&lt;/&gt;<small>CODE</small></div>
        <div className="float-chip chip-ai"><BrainCircuit /><small>AI</small></div>
        <div className="float-chip chip-data">01<span>10</span><small>DATA</small></div>
        <div className="art-caption"><span className="pulse" /> {t('hero.artCaption')}</div>
      </div>
      <a className="scroll-hint" href={`/${lang}#about`}><ArrowDown size={16} />{t('hero.scroll')}</a>
    </section>
  )
}
