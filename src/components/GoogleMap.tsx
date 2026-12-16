import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getMapConsent, PRIVACY_CONSENT_CHANGE_EVENT, setMapConsent } from '@/utils/privacy'

interface GoogleMapProps {
  className?: string
  height?: string
}

/**
 * GoogleMap
 * ---------
 * Embeds an interactive Google Map centered on Toamasina (Boulevard Ratsimilaho,
 * Salazamay Nord). Uses the no-API-key embed endpoint so it works out of
 * the box. To use a custom pin / Places API key, replace the iframe
 * `src` with your own Maps Embed API URL.
 */
export default function GoogleMap({ className = '', height = '420px' }: GoogleMapProps) {
  const { i18n } = useTranslation()
  const [consent, setConsent] = useState(getMapConsent)
  const english = i18n.resolvedLanguage?.startsWith('en')

  useEffect(() => {
    const updateConsent = () => setConsent(getMapConsent())
    window.addEventListener(PRIVACY_CONSENT_CHANGE_EVENT, updateConsent)
    return () => window.removeEventListener(PRIVACY_CONSENT_CHANGE_EVENT, updateConsent)
  }, [])

  const query = encodeURIComponent("Marina Beach Toamasina, Boulevard Ratsimilaho, Salazamay Nord, Toamasina, Madagascar")

  return (
    <div className={`${className} relative overflow-hidden bg-gray-100`} style={{ minHeight: height }}>
      {consent === 'accepted' ? <div style={{ height }}>
      <iframe
        title="Marina Beach Toamasina — Localisation"
        src={`https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-md"
      />
      </div> : (
        <div className="flex h-full min-h-[320px] flex-col items-center justify-center px-6 py-10 text-center" style={{ minHeight: height }}>
          <p className="max-w-lg text-sm leading-6 text-gray-700">
            {english
              ? 'Google Maps is disabled until you allow this optional content. Google may receive your IP address and other technical data when it loads.'
              : 'Google Maps est désactivé tant que vous n’autorisez pas ce contenu facultatif. Google peut recevoir votre adresse IP et d’autres données techniques lors de son chargement.'}
          </p>
          <button type="button" onClick={() => setMapConsent('accepted')} className="mt-4 rounded bg-gold-600 px-5 py-3 text-sm font-medium text-white hover:bg-gold-700">
            {english ? 'Allow Google Maps' : 'Autoriser Google Maps'}
          </button>
        </div>
      )}
    </div>
  )
}
