import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, X } from 'lucide-react'
import { projects } from '../../data/projects'
import { ProjectTechnologies } from './ProjectTechnologies'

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

    const getFocusableElements = () => [...(dialog.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? [])].filter(element => element.getAttribute('aria-hidden') !== 'true' && element.getClientRects().length > 0)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusableElements()
      if (!focusable.length) {
        event.preventDefault()
        dialog.current?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialog.current?.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.current?.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose, project])

  return createPortal(
    <AnimatePresence>
      {project && <motion.div
        className="modal-backdrop"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0 }}
        onClick={event => event.target === event.currentTarget && onClose()}
      >
        <motion.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
          tabIndex={-1}
          className="project-modal"
          initial={reduceMotion ? false : { opacity: 0, scale: .985, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: .99, y: 6 }}
          transition={{ duration: reduceMotion ? 0 : .2 }}
          onClick={event => event.stopPropagation()}
        >
          <header className="modal-header">
            <div className="modal-heading-copy">
              <div className="project-meta">
                <span className="project-category">{project.categories.map(category => t(`projects.filters.${category}`)).join(' · ')}</span>
                <span className={`status ${project.status === 'completed' ? 'done' : 'status-unconfirmed'}`}>{t(`projects.status.${project.status}`)}</span>
              </div>
              <h2 id="modal-title">{project.title}</h2>
            </div>
            <button ref={closeButton} type="button" className="modal-close" onClick={onClose} aria-label={t('projects.close')}><X /></button>
          </header>

          <div className="modal-body">
            <aside className="modal-art" aria-hidden="true">
              <project.icon size={42} strokeWidth={1.4} />
              <span>{t('projects.placeholder')}</span>
            </aside>
            <div className="modal-content">
              <section className="modal-section">
                <h3>{t('projects.context')}</h3>
                <p id="modal-description">{(project.context ?? project.description)[language]}</p>
              </section>
              {project.problem && <section className="modal-section"><h3>{t('projects.problem')}</h3><p>{project.problem[language]}</p></section>}
              {project.solution && <section className="modal-section"><h3>{t('projects.solution')}</h3><p>{project.solution[language]}</p></section>}
              {project.features && <section className="modal-section"><h3>{t('projects.features')}</h3><ul>{project.features[language].map(feature => <li key={feature}>{feature}</li>)}</ul></section>}
              {project.personalRole && <section className="modal-section"><h3>{t('projects.role')}</h3><p>{project.personalRole[language]}</p></section>}
              {project.isTeamProject && <p className="team-badge">{t('projects.teamProject')}</p>}
              {project.technologies.length > 0 && <section className="modal-section"><h3>{t('projects.technologies')}</h3><ProjectTechnologies technologies={project.technologies} /></section>}
              {project.githubUrl && <a className="text-link project-external-link" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>}
            </div>
          </div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>,
    document.body,
  )
}
