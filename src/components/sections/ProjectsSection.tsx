import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'
import { mainProjects, miniProjects } from '../../data/projects'
import { ProjectCard } from '../projects/ProjectCard'

type ProjectsSectionProps = { reducedMotion: boolean | null; onProjectOpen: (index: number) => void }
const filters = ['all', 'business', 'web', 'ai', 'mobile', 'mini'] as const

export function ProjectsSection({ reducedMotion, onProjectOpen }: ProjectsSectionProps) {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const visibleMain = useMemo(() => mainProjects.map(project => ({ project, index: mainProjects.indexOf(project) })).filter(({ project }) => filter === 'all' || (filter === 'business' ? project.categories.includes('saas') : filter === 'mini' ? false : project.categories.includes(filter))), [filter])
  const visibleMini = filter === 'all' || filter === 'mini' ? miniProjects.map(project => ({ project, index: mainProjects.length + miniProjects.indexOf(project) })) : []
  const shownCount = filter === 'mini' ? visibleMini.length : visibleMain.length + visibleMini.length

  return <section id="projects" className="section-shell section-block projects-section">
    <SectionHeading eyebrow={t('projects.label')} title={t('projects.title')} lead={t('projects.lead')} />
    <div className="project-filters" role="group" aria-label={t('projects.filterLabel')}>
      {filters.map(item => <button type="button" key={item} className={filter === item ? 'selected' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{t(`projects.filters.${item}`)}</button>)}
      <span className="project-count" aria-live="polite">{t('projects.count', { count: shownCount })}</span>
    </div>
    {filter !== 'mini' && <div className="project-grid" aria-label={t('projects.title')}>
      <AnimatePresence mode="popLayout">{visibleMain.map(({ project, index }) => <ProjectCard key={project.id} project={project} index={index} reducedMotion={reducedMotion} onOpen={() => onProjectOpen(index)} />)}</AnimatePresence>
    </div>}
    {visibleMini.length > 0 && <div className="mini-projects-block">
      {/* <div className="mini-projects-heading"><span className="eyebrow">03 / EXPERIMENTS</span><h3>{t('projects.miniTitle')}</h3></div> */}
      <motion.div layout className="project-grid mini-project-grid">
      <AnimatePresence mode="popLayout">{visibleMini.map(({ project, index }) => <ProjectCard key={project.id} project={project} index={index} reducedMotion={reducedMotion} onOpen={() => onProjectOpen(index)} compact />)}</AnimatePresence>
      </motion.div>
    </div>}
  </section>
}
