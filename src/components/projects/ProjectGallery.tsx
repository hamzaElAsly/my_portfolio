import type { Project } from '../../data/projects'
import { useTranslation } from 'react-i18next'

type ProjectGalleryProps = { project: Project }

/** Uses an explicitly labeled placeholder until real project screenshots are supplied. */
export function ProjectGallery({ project }: ProjectGalleryProps) {
  const { t } = useTranslation()
  const Icon = project.icon
  return <div className="project-gallery" aria-label={t('projects.gallery')}>
    <div className="project-gallery-placeholder"><Icon size={24} aria-hidden="true" /><span>{t('projects.placeholder')}</span></div>
  </div>
}
