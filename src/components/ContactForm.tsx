import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CheckCircle, AlertCircle } from 'lucide-react'
import type { ContactFormData } from '@/types'
import { validateEmail, validatePhone } from '@/utils/helpers'
import { api } from '@/utils/api'
import PrivacyNotice from '@/components/PrivacyNotice'

type Status = 'idle' | 'sending' | 'success' | 'error'

/**
 * ContactForm
 * -----------
 * Fully client-validated contact form. On submit, sends data to the backend API.
 */
export default function ContactForm() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  function update<K extends keyof ContactFormData>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof ContactFormData, string>> = {}
    if (!form.name.trim()) next.name = 'required'
    if (!validateEmail(form.email)) next.email = 'invalid'
    if (!validatePhone(form.phone)) next.phone = 'invalid'
    if (!form.message.trim()) next.message = 'required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      const result = await api.sendContact(form)
      if (result.error) {
        setStatus('error')
      } else {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20'
  const labelClass = 'mb-2 block text-sm font-medium text-charcoal'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {t('contact.nameLabel')} *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder={t('contact.namePlaceholder')}
            className={inputClass}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">Ce champ est requis</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {t('contact.emailLabel')} *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder={t('contact.emailPlaceholder')}
            className={inputClass}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">Adresse e-mail invalide</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            {t('contact.phoneLabel')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder={t('contact.phonePlaceholder')}
            className={inputClass}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">Numéro invalide</p>}
        </div>
        <div>
          <label htmlFor="contact-subject" className={labelClass}>
            {t('contact.subjectLabel')}
          </label>
          <input
            id="contact-subject"
            type="text"
            value={form.subject}
            onChange={(e) => update('subject', e.target.value)}
            placeholder={t('contact.subjectPlaceholder')}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {t('contact.messageLabel')} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder={t('contact.messagePlaceholder')}
          className={inputClass}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">Ce champ est requis</p>}
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn-gold w-full sm:w-auto disabled:opacity-60">
        {status === 'sending' ? t('common.sending') : t('contact.submitButton')}
      </button>
      <PrivacyNotice />

      {status === 'success' && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle size={18} /> {t('contact.successMessage')}
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} /> {t('contact.errorMessage')}
        </div>
      )}
    </form>
  )
}
