import { Award, BriefcaseBusiness, Check, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'

const certifications = ['Python Essentials 1', 'JavaScript Essentials 1 & 2', 'Office Word Certificate — 2021', 'Scrum Fundamentals']

export function ExperienceSection() {
  const { t } = useTranslation()
  const reducedMotion = useReducedMotion()
  const entries = [
    { date: `2023 — ${t('experience.present')}`, icon: BriefcaseBusiness, title: t('experience.freelance'), description: t('experience.freelanceText') },
    { date: `2025 — ${t('experience.present')}`, icon: GraduationCap, title: t('experience.degree'), description: 'Université Privée de Fès' },
    { date: '2024 — 2025', icon: GraduationCap, title: t('experience.license'), description: t('experience.licenseNote') },
  ]

  return (
    <section id="experience" className="section-shell section-block">
      <SectionHeading eyebrow={t('experience.label')} title={t('experience.title')} lead={t('experience.lead')} />
      <div className="journey-grid">
        <div className="timeline">
          {entries.map(({ date, icon: Icon, title, description }, index) => <motion.article className="timeline-item" key={title} initial={reducedMotion ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .32, delay: reducedMotion ? 0 : index * .08 }}><span className="timeline-dot" /><div className="timeline-card"><span className="timeline-date">{date}</span><span className="timeline-entry-icon"><Icon size={18} /></span><h3>{title}</h3><p>{description}</p></div></motion.article>)}
        </div>
        <aside className="cert-panel"><Award size={25} /><h3>{t('experience.certTitle')}</h3><ul>{certifications.map(certification => <li key={certification}><Check size={15} />{certification}</li>)}</ul></aside>
      </div>
    </section>
  )
}
