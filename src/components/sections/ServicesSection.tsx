import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'
import { services } from '../../data/services'

type ServicesSectionProps = { reducedMotion: boolean | null }

export function ServicesSection({ reducedMotion }: ServicesSectionProps) {
  const { t } = useTranslation()

  return (
    <section id="services" className="section-shell section-block">
      <SectionHeading eyebrow="05" title={t('services.title')} lead={t('services.lead')} />
      <div className="service-grid">
        {services.map(({ id, icon: Icon }, index) => <motion.article key={id} whileHover={reducedMotion ? undefined : { y: -4 }} className="service-card"><span className="service-num">0{index + 1}</span><span className="service-icon"><Icon /></span><h3>{t(`services.items.${id}.title`)}</h3><p>{t(`services.items.${id}.description`)}</p></motion.article>)}
      </div>
    </section>
  )
}
