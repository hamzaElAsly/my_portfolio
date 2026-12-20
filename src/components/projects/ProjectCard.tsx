import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Project } from '../../data/projects'
import { ProjectTechnologies } from './ProjectTechnologies'

type ProjectCardProps = { project: Project; index: number; reducedMotion: boolean | null; onOpen: () => void; compact?: boolean }

export function ProjectCard({ project, index, reducedMotion, onOpen, compact = false }: ProjectCardProps) {
  const { t, i18n } = useTranslation()
  const Icon = project.icon
  const language = i18n.language.startsWith('fr') ? 'fr' : 'en'
  return <motion.article layout initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: 8 }} transition={{ duration: .25, delay: reducedMotion ? 0 : Math.min(index % 6, 5) * .04 }} whileHover={reducedMotion ? undefined : { y: -4 }} className={`project-card${compact ? ' project-card-compact' : ''}`}>
    <button type="button" className="project-visual" onClick={onOpen} aria-label={`${t('projects.open')} ${project.title}`}>
      <span className="project-placeholder-label">{t('projects.placeholder')}</span><span className="visual-grid" aria-hidden="true" /><span className="project-visual-icon"><Icon size={34} strokeWidth={1.5} /></span>
      <span className="visual-title">{project.title}</span><span className="visual-tag">{project.number} / {project.isMini ? '03' : '10'}</span>
    </button>
    <div className="project-info">
      <div className="project-meta"><span className="project-category">{project.categories.map(category => t(`projects.filters.${category}`)).join(' · ')}</span><span className={`status ${project.status === 'completed' ? 'done' : 'status-unconfirmed'}`}>{t(`projects.status.${project.status}`)}</span></div>
      <h3>{project.title}</h3><p>{project.description[language]}</p>
      {project.isTeamProject && <span className="team-badge">{t('projects.teamProject')}</span>}
      {project.technologies.length > 0 && <ProjectTechnologies technologies={project.technologies} limit={compact ? 4 : 5} />}
      <button type="button" className="text-link" onClick={onOpen}>{t('projects.open')} <ArrowUpRight size={15} /></button>
    </div>
  </motion.article>
}
