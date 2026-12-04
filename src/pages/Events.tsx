import { useTranslation } from 'react-i18next'
import {
  Users,
  CheckCircle2,
  AlertCircle,
  Projector,
  Volume2,
  Wifi,
  Snowflake,
  Utensils,
  Lightbulb,
  CalendarDays,
  MessageSquare,
  ArrowRight,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import { equipmentKeys } from '@/data/events'
import type { EventFormData, EventRoom } from '@/types'
import { validateEmail, validatePhone } from '@/utils/helpers'
import { api, resolveImageUrl } from '@/utils/api'

const equipmentCards = [
  { key: 'equipment1', image: '/images/events/events/projector-room.jpg', icon: Projector },
  { key: 'equipment2', image: '/images/events/events/audio-system-mixer.jpg', icon: Volume2 },
  { key: 'equipment3', image: '/images/events/events/wifi-router.jpg', icon: Wifi },
  { key: 'equipment4', image: '/images/events/events/climatisation.png', icon: Snowflake },
  { key: 'equipment5', image: '/images/events/events/catering-buffet.jpg', icon: Utensils },
  { key: 'equipment6', image: '/images/Photo-Evenements-1200.jpg', icon: Lightbulb },
]

const quoteHighlights = [
  { title: 'events.dateLabel', description: 'events.dateHelp', icon: CalendarDays },
  { title: 'events.guestCountLabel', description: 'events.guestCountHelp', icon: Users },
  { title: 'contact.messageLabel', description: 'events.messageHelp', icon: MessageSquare },
]

export default function Events() {
  const { t, i18n } = useTranslation()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle')
  const [eventRooms, setEventRooms] = useState<EventRoom[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [form, setForm] = useState<EventFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    eventDate: '',
    guestCount: '',
  })
  const english = i18n.resolvedLanguage?.startsWith('en')

  useEffect(() => {
    async function fetchEventRooms() {
      const response = await api.getEvents()
      if (response.error) {
        setError(response.error)
      } else if (response.data) {
        setEventRooms(response.data)
      }
      setLoading(false)
    }
    fetchEventRooms()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event rooms...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load event rooms: {error}</p>
          <button onClick={() => window.location.reload()} className="btn-gold">
            Retry
          </button>
        </div>
      </div>
    )
  }

  function update<K extends keyof EventFormData>(key: K, value: string) {
    setForm((p) => ({ ...p, [key]: value }))
    if (submitError) setSubmitError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitError(null)

    // Validation côté client
    if (!form.name.trim()) {
      setSubmitError('Veuillez saisir votre nom.')
      return
    }
    if (!validateEmail(form.email.trim())) {
      setSubmitError('Veuillez saisir une adresse email valide.')
      return
    }
    if (form.phone.trim() && !validatePhone(form.phone.trim())) {
      setSubmitError('Veuillez saisir un numéro de téléphone valide.')
      return
    }
    if (!form.eventDate) {
      setSubmitError("Veuillez choisir la date de l'événement.")
      return
    }
    const guestCount = Number(form.guestCount)
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 1000) {
      setSubmitError("Veuillez indiquer le nombre de personnes.")
      return
    }
    if (!form.message.trim()) {
      setSubmitError('Veuillez décrire votre projet.')
      return
    }

    setStatus('sending')
    try {
      const result = await api.sendEventInquiry({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        guestCount: String(guestCount),
      })
      if (result.error) {
        console.error('[Marina Beach] Event inquiry failed:', result.error)
        setSubmitError(
          typeof result.error === 'string' && result.error !== 'Network error'
            ? `L'envoi a échoué : ${result.error}`
            : "L'envoi a échoué. Vérifiez votre connexion et réessayez."
        )
        setStatus('idle')
      } else {
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          eventDate: '',
          guestCount: '',
        })
        setStatus('success')
      }
    } catch (err) {
      console.error('[Marina Beach] Event inquiry exception:', err)
      setSubmitError('Impossible de contacter le serveur. Veuillez réessayer plus tard.')
      setStatus('idle')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20'
  const labelClass = 'mb-2 block text-sm font-medium text-charcoal'
  const requiredMark = <span className="text-gold-600" aria-hidden="true"> *</span>

  return (
    <>
      <PageHero
        image="/images/Photo-Evenements-1200.jpg"
        title={t('events.heroTitle')}
        subtitle={t('events.heroSubtitle')}
        expanded
      />

      {/* Intro */}
      <AnimatedSection className="container-luxe py-16 md:py-20">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gold-200/70 bg-white px-6 py-12 text-center md:px-16 md:py-14">
          <div className="mx-auto mb-7 h-1 w-16 rounded-full bg-gold-500" />
          <h2 className="mx-auto max-w-4xl text-balance font-sans text-4xl font-medium leading-[1.12] text-charcoal md:text-5xl">
            {t('events.introTitle')}
          </h2>
          <p className="mx-auto mt-7 max-w-4xl text-center text-base leading-8 text-gray-600 md:text-lg md:leading-8">
            {t('events.introText')}
          </p>
        </div>
      </AnimatedSection>

      {/* Rooms with capacity */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('events.roomsTitle')} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {eventRooms.length > 0 ? eventRooms.map((room, idx) => (
              <AnimatedSection key={room.id} delay={idx * 0.1} className="group bg-white rounded-md overflow-hidden shadow-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={resolveImageUrl(room.image)} alt={(english ? room.nameEn : room.name) || t(`events.${room.key}Name`)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg mb-2">{(english ? room.nameEn : room.name) || t(`events.${room.key}Name`)}</h3>
                  <div className="flex items-center gap-2 text-sm text-gold-600 mb-2">
                    <Users size={16} /> {room.capacity ?? t(`events.${room.key}Capacity`)}
                  </div>
                  <p className="text-sm text-gray-600">
                    {(english ? room.descriptionEn : room.description) || t(`events.${room.key}Style`)}
                  </p>
                </div>
              </AnimatedSection>
            )) : (
              <p className="text-center text-gray-600 col-span-3">Event rooms not available at the moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <AnimatedSection className="container-luxe py-20 md:py-24">
        <SectionHeading title={t('events.equipmentTitle')} />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipmentCards.filter(({ key }) => equipmentKeys.includes(key)).map(({ key, image, icon: Icon }) => (
            <article key={key} className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-charcoal shadow-card">
              <img
                src={image}
                alt={t(`events.${key}`)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20 transition-opacity duration-300 group-hover:from-black/75" />
              <span className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-gold-500/90 text-white shadow-lg">
                <Icon size={23} strokeWidth={1.8} />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-sans text-xl font-semibold leading-snug text-white md:text-2xl">{t(`events.${key}`)}</h3>
                {key === 'equipment2' && (
                  <p className="mt-2 text-[10px] leading-relaxed text-white/75">
                    <a
                      href="https://commons.wikimedia.org/wiki/File:Mackie_ONYX-2480,_VTC_conference_room_control_booth.jpg"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-white"
                    >
                      Bill McCurdy
                    </a>
                    {' · '}
                    <a
                      href="https://creativecommons.org/licenses/by-sa/2.0/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-white"
                    >
                      CC BY-SA 2.0
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>

      {/* Quote request form */}
      <section className="bg-charcoal py-20 md:py-24">
        <div className="container-luxe grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="pt-2">
            <div className="mb-4 text-xs font-medium uppercase tracking-widest2 text-gold-400">
              {t('events.formEyebrow')}
            </div>
            <h2 className="font-sans text-4xl font-medium leading-tight text-white md:text-5xl">
              {t('events.formTitle')}
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 md:text-base">
              {t('events.formText')}
            </p>
            <div className="my-7 h-px max-w-lg bg-white/20" />
            <p className="mb-5 text-sm leading-6 text-white/70">{t('events.formIntro')}</p>
            <div className="max-w-lg space-y-3">
              {quoteHighlights.map(({ title, description, icon: Icon }) => (
                <div key={title} className="flex items-start gap-4 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-4">
                  <Icon size={19} className="mt-0.5 shrink-0 text-gold-400" strokeWidth={1.8} />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t(title)}</h3>
                    <p className="mt-1 text-xs leading-5 text-white/65">{t(description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border-t-4 border-gold-500 bg-white shadow-soft-lg">
            <div className="flex items-center gap-4 border-b border-gray-100 px-6 py-5 md:px-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold-600">
                <CalendarDays size={20} strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="font-sans text-xl font-semibold text-charcoal">{t('events.formCardTitle')}</h3>
                <p className="mt-1 text-xs leading-5 text-gray-500">{t('events.formCardText')}</p>
              </div>
            </div>

            {status === 'success' ? (
              <div className="p-8 text-center text-gold-700 md:p-12">
                <CheckCircle2 size={34} className="mx-auto mb-3 text-gold-600" />
                <p className="text-sm leading-6">{t('contact.successMessage')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 px-6 py-6 md:px-8 md:py-7">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="event-name" className={labelClass}>{t('contact.nameLabel')}{requiredMark}</label>
                    <input
                      id="event-name"
                      required
                      placeholder={t('contact.namePlaceholder')}
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="event-email" className={labelClass}>{t('contact.emailLabel')}{requiredMark}</label>
                    <input
                      id="event-email"
                      required
                      type="email"
                      placeholder={t('contact.emailPlaceholder')}
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="event-phone" className={labelClass}>
                      {t('contact.phoneLabel')} <span className="font-normal text-gray-500">({t('events.optionalLabel')})</span>
                    </label>
                    <input
                      id="event-phone"
                      type="tel"
                      placeholder={t('contact.phonePlaceholder')}
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="event-guests" className={labelClass}>{t('events.guestCountLabel')}{requiredMark}</label>
                    <input
                      id="event-guests"
                      required
                      type="number"
                      min={1}
                      max={1000}
                      placeholder={t('events.guestCountPlaceholder')}
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="event-date" className={labelClass}>{t('events.dateLabel')}{requiredMark}</label>
                  <input
                    id="event-date"
                    required
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => update('eventDate', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="event-message" className={labelClass}>{t('contact.messageLabel')}{requiredMark}</label>
                  <textarea
                    id="event-message"
                    required
                    rows={4}
                    placeholder={t('contact.messagePlaceholder')}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    className={inputClass}
                  />
                </div>

                {submitError && (
                  <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex flex-col items-start justify-between gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs leading-5 text-gray-500">
                    <span className="font-semibold text-gold-700">*</span> {t('events.requiredNote')}
                  </p>
                  <button type="submit" disabled={status === 'sending'} className="btn-gold !px-7 !py-3 disabled:opacity-60">
                    {status === 'sending' ? t('common.sending') : t('common.send')}
                    {status !== 'sending' && <ArrowRight size={17} />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}