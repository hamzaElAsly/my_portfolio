import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { projects } from '../../data/projects'

type ProjectModalProps = {
  projectIndex: number | null
  onClose: () => void
}

export function ProjectModal({ projectIndex, onClose }: ProjectModalProps) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (projectIndex === null) return
    const oldOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose, projectIndex])

  const project = projectIndex === null ? null : projects[projectIndex]

  return (
    <AnimatePresence>
      {project && projectIndex !== null && (
        <motion.div className="modal-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => event.target === event.currentTarget && onClose()}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="project-modal" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }}>
            <button ref={closeButton} className="modal-close" onClick={onClose} aria-label={t('projects.close')}><X /></button>
            <div className={`modal-art visual-${projectIndex}`}><span>{project.name}</span></div>
            <div className="modal-content">
              <div className="eyebrow">{t(`projects.items.${projectIndex}.category`)}</div>
              <h2 id="modal-title">{project.name}</h2>
              <p>{t(`projects.items.${projectIndex}.description`)}</p>
              <h3>{t('projects.role')}</h3>
              <p>{t(`projects.items.${projectIndex}.role`)}</p>
              <div className="project-stack">{project.stack.split(' · ').map(technology => <span key={technology}>{technology}</span>)}</div>
              <div className="modal-status">{t('projects.statusLabel')}: {t(`projects.status.${projectIndex < 2 ? 'done' : 'pending'}`)}</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
