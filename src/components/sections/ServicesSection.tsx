import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'
import { services } from '../../data/services'

type ServicesSectionProps = { reducedMotion: boolean | null }

export function ServicesSection({ reducedMotion }: ServicesSectionProps) {
  const { t } = useTranslation()

  return (
    <section id="services" className="section-shell section-block">
      <SectionHeading eyebrow={t('services.label')} title={t('services.title')} lead={t('services.lead')} />
      <div className="service-grid">
        {services.map(({ id, icon: Icon }, index) => <motion.article key={id} initial={reducedMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .3, delay: reducedMotion ? 0 : index * .05 }} whileHover={reducedMotion ? undefined : { y: -4 }} className={`service-card ${id === 'maintenance' ? 'service-card-wide' : ''}`}><span className="service-num">0{index + 1}</span><span className="service-icon"><Icon /></span><h3>{t(`services.items.${id}.title`)}</h3><p>{t(`services.items.${id}.description`)}</p></motion.article>)}
      </div>
    </section>
  )
}
