import { useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Send } from 'lucide-react'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
  website: z.string().optional(),
})

type ContactField = 'name' | 'email' | 'subject' | 'message'
type FormState = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm() {
  const { t } = useTranslation()
  const submitting = useRef(false)
  const [formState, setFormState] = useState<FormState>('idle')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, boolean>>>({})

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    const form = event.currentTarget
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form).entries()))
    if (!parsed.success) {
      setFieldErrors(Object.fromEntries(parsed.error.issues.flatMap(issue => issue.path.length ? [[String(issue.path[0]), true]] : [])))
      setFormState('idle')
      return
    }

    setFieldErrors({})
    submitting.current = true
    setFormState('loading')
    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
        throw new Error('Invalid contact service response')
      }
      const result: unknown = await response.json()
      if (!response.ok || typeof result !== 'object' || result === null || !('success' in result) || result.success !== true) {
        throw new Error('Contact service unavailable')
      }
      setFormState('success')
      form.reset()
    } catch {
      setFormState('error')
    } finally {
      submitting.current = false
    }
  }

  const invalid = (field: ContactField) => fieldErrors[field] || undefined

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-two">
        <label htmlFor="contact-name">{t('contact.name')}
          <input id="contact-name" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder={t('contact.namePlaceholder')} aria-invalid={Boolean(invalid('name'))} aria-describedby={invalid('name') ? 'contact-name-error' : undefined} />
          {invalid('name') && <small className="field-error" id="contact-name-error" role="alert">{t('contact.validationError')}</small>}
        </label>
        <label htmlFor="contact-email">{t('contact.email')}
          <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@example.com" aria-invalid={Boolean(invalid('email'))} aria-describedby={invalid('email') ? 'contact-email-error' : undefined} />
          {invalid('email') && <small className="field-error" id="contact-email-error" role="alert">{t('contact.validationError')}</small>}
        </label>
      </div>
      <label htmlFor="contact-subject">{t('contact.subject')}
        <input id="contact-subject" name="subject" required minLength={3} maxLength={150} placeholder={t('contact.subjectPlaceholder')} aria-invalid={Boolean(invalid('subject'))} aria-describedby={invalid('subject') ? 'contact-subject-error' : undefined} />
        {invalid('subject') && <small className="field-error" id="contact-subject-error" role="alert">{t('contact.validationError')}</small>}
      </label>
      <label htmlFor="contact-message">{t('contact.message')}
        <textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={4} placeholder={t('contact.messagePlaceholder')} aria-invalid={Boolean(invalid('message'))} aria-describedby={invalid('message') ? 'contact-message-error' : undefined} />
        {invalid('message') && <small className="field-error" id="contact-message-error" role="alert">{t('contact.validationError')}</small>}
      </label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="button" type="submit" disabled={formState === 'loading'}>{formState === 'loading' ? t('contact.sending') : t('contact.send')} <Send size={16} /></button>
      {formState === 'success' && <p className="form-message success" role="status">{t('contact.success')}</p>}
      {formState === 'error' && <p className="form-message error" role="alert">{t('contact.error')}</p>}
    </form>
  )
}
