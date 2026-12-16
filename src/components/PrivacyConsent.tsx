import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  getMapConsent,
  OPEN_PRIVACY_SETTINGS_EVENT,
  setMapConsent,
} from '@/utils/privacy'

export default function PrivacyConsent() {
  const { i18n } = useTranslation()
  const [visible, setVisible] = useState(false)
  const english = i18n.resolvedLanguage?.startsWith('en')

  useEffect(() => {
    setVisible(getMapConsent() === null)
    const show = () => setVisible(true)
    window.addEventListener(OPEN_PRIVACY_SETTINGS_EVENT, show)
    return () => window.removeEventListener(OPEN_PRIVACY_SETTINGS_EVENT, show)
  }, [])

  function choose(consent: 'accepted' | 'rejected') {
    setMapConsent(consent)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside
      aria-label={english ? 'Privacy preferences' : 'Préférences de confidentialité'}
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-gray-200 bg-white p-5 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] sm:p-6"
      role="dialog"
      aria-live="polite"
    >
      <div className="container-luxe flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <h2 className="font-sans text-base font-semibold text-charcoal">
            {english ? 'Your privacy choices' : 'Vos choix de confidentialité'}
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-600">
            {english
              ? 'The site works without optional trackers. Google Maps is blocked until you allow it; allowing it sends technical data such as your IP address to Google. You can change this choice at any time.'
              : 'Le site fonctionne sans traceur facultatif. Google Maps reste bloqué tant que vous ne l’autorisez pas ; son activation transmet notamment votre adresse IP à Google. Vous pourrez modifier ce choix à tout moment.'}{' '}
            <Link to="/confidentialite" className="font-medium text-gold-700 underline underline-offset-2">
              {english ? 'Privacy policy' : 'Politique de confidentialité'}
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button type="button" onClick={() => choose('rejected')} className="rounded border border-gray-300 px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-gray-50">
            {english ? 'Reject optional content' : 'Tout refuser'}
          </button>
          <button type="button" onClick={() => choose('accepted')} className="rounded bg-gold-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-gold-700">
            {english ? 'Allow Google Maps' : 'Autoriser Google Maps'}
          </button>
        </div>
      </div>
    </aside>
  )
}