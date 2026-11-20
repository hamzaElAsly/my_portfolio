import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ComponentType } from 'react'
import type { LucideProps } from 'lucide-react'

type Project = { name: string; stack: string; icon: ComponentType<LucideProps> }

type ProjectCardProps = {
  project: Project
  index: number
  reducedMotion: boolean | null
  onOpen: () => void
}

export function ProjectCard({ project, index, reducedMotion, onOpen }: ProjectCardProps) {
  const { t } = useTranslation()
  const Icon = project.icon
  const status = index < 2 ? 'done' : 'pending'

  return (
    <motion.article whileHover={reducedMotion ? undefined : { y: -5 }} className="project-card">
      <button className={`project-visual visual-${index}`} onClick={onOpen} aria-label={`${t('projects.open')} ${project.name}`}>
        <span className="visual-grid" /><Icon size={36} />
        <span className="visual-title">{project.name}</span>
        <span className="visual-tag">{String(index + 1).padStart(2, '0')} / 04</span>
      </button>
      <div className="project-info">
        <div className="project-meta">
          <span>{t(`projects.items.${index}.category`)}</span>
          <span className={`status ${status === 'done' ? 'done' : ''}`}>{t(`projects.status.${status}`)}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{t(`projects.items.${index}.description`)}</p>
        <div className="project-stack">{project.stack.split(' · ').map(technology => <span key={technology}>{technology}</span>)}</div>
        <button className="text-link" onClick={onOpen}>{t('projects.open')} <ArrowRight size={15} /></button>
      </div>
    </motion.article>
  )
}
