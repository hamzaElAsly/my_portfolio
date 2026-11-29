import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '../common/SectionHeading'
import { projects } from '../../data/projects'
import { ProjectCard } from '../projects/ProjectCard'

type ProjectsSectionProps = {
  reducedMotion: boolean | null
  onProjectOpen: (index: number) => void
}

export function ProjectsSection({ reducedMotion, onProjectOpen }: ProjectsSectionProps) {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const visibleProjects = useMemo(() => projects.map((project, index) => ({ project, index })).filter(({ project }) => filter === 'all' || project.category === filter), [filter])
  const filters = ['all', 'web', 'ecommerce', 'automation'] as const

  return (
    <section id="projects" className="section-shell section-block">
      <SectionHeading eyebrow={t('projects.label')} title={t('projects.title')} lead={t('projects.lead')} />
      <div className="project-filters" role="group" aria-label={t('projects.filterLabel')}>
        {filters.map(item => <button type="button" key={item} className={filter === item ? 'selected' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{t(`projects.filters.${item}`)}</button>)}
      </div>
      <motion.div layout className="project-grid">
        {visibleProjects.map(({ project, index }) => <ProjectCard key={project.name} project={project} index={index} reducedMotion={reducedMotion} onOpen={() => onProjectOpen(index)} />)}
      </motion.div>
    </section>
  )
}
