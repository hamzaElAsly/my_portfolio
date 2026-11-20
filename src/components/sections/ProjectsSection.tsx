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

  return (
    <section id="projects" className="section-shell section-block">
      <SectionHeading eyebrow="03" title={t('projects.title')} lead={t('projects.lead')} />
      <div className="project-grid">
        {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} reducedMotion={reducedMotion} onOpen={() => onProjectOpen(index)} />)}
      </div>
    </section>
  )
}
