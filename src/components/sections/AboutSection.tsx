import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'

const facts = ['university', 'location', 'fullstack', 'saas', 'ai', 'automation'] as const

export function AboutSection() {
  const { t } = useTranslation()

  return (
    <section id="about" className="section-shell section-block">
      <SectionHeading eyebrow="01" title={t('about.title')} />
      <div className="about-grid">
        <div className="about-copy"><p>{t('about.p1')}</p><p>{t('about.p2')}</p><p>{t('about.p3')}</p></div>
        <div className="facts-grid">
          {facts.map((key, index) => <div className="fact" key={key}><span className="fact-index">0{index + 1}</span><strong>{t(`about.facts.${key}`)}</strong><small>{t(`about.factLabels.${key}`)}</small></div>)}
        </div>
      </div>
    </section>
  )
}
