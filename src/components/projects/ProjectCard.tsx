import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ComponentType } from 'react'
import type { LucideProps } from 'lucide-react'

type Project = { name: string; category: string; status: 'done' | 'pending'; stack: string; icon: ComponentType<LucideProps> }
type ProjectCardProps = { project: Project; index: number; reducedMotion: boolean | null; onOpen: () => void }

export function ProjectCard({ project, index, reducedMotion, onOpen }: ProjectCardProps) {
  const { t } = useTranslation()
  const Icon = project.icon

  return (
    <motion.article layout whileHover={reducedMotion ? undefined : { y: -5 }} className="project-card" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .28, delay: reducedMotion ? 0 : index * .06 }}>
      <button className={`project-visual visual-${index}`} onClick={onOpen} aria-label={`${t('projects.open')} ${project.name}`}>
        <span className="visual-grid" /><span className="project-visual-icon"><Icon size={36} /></span>
        <span className="visual-title">{project.name}</span>
        <span className="visual-tag">{String(index + 1).padStart(2, '0')} / 04</span>
      </button>
      <div className="project-info">
        <div className="project-meta"><span className="project-category">{t(`projects.filters.${project.category}`)}</span><span className={`status ${project.status === 'done' ? 'done' : ''}`}>{t(`projects.status.${project.status}`)}</span></div>
        <h3>{project.name}</h3>
        <p>{t(`projects.items.${index}.description`)}</p>
        <div className="project-stack">{project.stack.split(' · ').map(technology => <span key={technology}>{technology}</span>)}</div>
        <button className="text-link" onClick={onOpen}>{t('projects.open')} <ArrowUpRight size={15} /></button>
      </div>
    </motion.article>
  )
}
