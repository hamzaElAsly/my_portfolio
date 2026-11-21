import { Check, GraduationCap } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'

const certifications = ['Python Essentials 1', 'JavaScript Essentials 1 & 2', 'Office Word Certificate — 2021', 'Scrum Fundamentals']

export function ExperienceSection() {
  const { t } = useTranslation()

  return (
    <section id="experience" className="section-shell section-block">
      <SectionHeading eyebrow="04" title={t('experience.title')} lead={t('experience.lead')} />
      <div className="journey-grid">
        <div className="timeline">
          <div className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">2023 — {t('experience.present')}</div><h3>{t('experience.freelance')}</h3><p>{t('experience.freelanceText')}</p></div>
          <div className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">2025 — {t('experience.present')}</div><h3>{t('experience.degree')}</h3><p>Université Privée de Fès</p></div>
          <div className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">2024 — 2025</div><h3>{t('experience.license')}</h3><p>{t('experience.licenseNote')}</p></div>
        </div>
        <div className="cert-panel"><GraduationCap /><h3>{t('experience.certTitle')}</h3><ul>{certifications.map(certification => <li key={certification}><Check size={15} />{certification}</li>)}</ul></div>
      </div>
    </section>
  )
}
