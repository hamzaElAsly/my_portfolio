import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, X } from 'lucide-react'
import { projects } from '../../data/projects'
import { ProjectGallery } from './ProjectGallery'

type ProjectModalProps = { projectIndex: number | null; onClose: () => void }

export function ProjectModal({ projectIndex, onClose }: ProjectModalProps) {
  const { t, i18n } = useTranslation()
  const reduceMotion = useReducedMotion()
  const closeButton = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const project = projectIndex === null ? null : projects[projectIndex]
  const language = i18n.language.startsWith('fr') ? 'fr' : 'en'

  useEffect(() => {
    if (!project) return
    const oldOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(element => !element.hasAttribute('disabled'))
        if (!focusable.length) return
        const first = focusable[0], last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener('keydown', onKeyDown); previouslyFocused?.focus() }
  }, [onClose, project])

  return <AnimatePresence>
    {project && <motion.div className="modal-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <motion.div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="project-modal" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}>
        <button ref={closeButton} type="button" className="modal-close" onClick={onClose} aria-label={t('projects.close')}><X /></button>
        <div className="modal-art"><project.icon size={42} strokeWidth={1.4} /><span>{t('projects.placeholder')}</span><strong>{project.title}</strong><ProjectGallery project={project} /></div>
        <div className="modal-content">
          <div className="project-meta"><span className="project-category">{project.categories.map(category => t(`projects.filters.${category}`)).join(' · ')}</span><span className={`status ${project.status === 'completed' ? 'done' : 'status-unconfirmed'}`}>{t(`projects.status.${project.status}`)}</span></div>
          <h2 id="modal-title">{project.title}</h2><p>{project.description[language]}</p>
          {project.problem && <><h3>{t('projects.problem')}</h3><p>{project.problem[language]}</p></>}
          {project.solution && <><h3>{t('projects.solution')}</h3><p>{project.solution[language]}</p></>}
          {project.features && <><h3>{t('projects.features')}</h3><ul>{project.features[language].map(feature => <li key={feature}>{feature}</li>)}</ul></>}
          {project.personalRole && <><h3>{t('projects.role')}</h3><p>{project.personalRole[language]}</p></>}
          {project.isTeamProject && <p className="team-badge">{t('projects.teamProject')}</p>}
          {project.technologies.length > 0 && <><h3>{t('projects.technologies')}</h3><div className="project-stack">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div></>}
          {project.githubUrl && <a className="text-link project-external-link" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>}
        </div>
      </motion.div>
    </motion.div>}
  </AnimatePresence>
}
