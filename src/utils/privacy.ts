export const MAP_CONSENT_KEY = 'marina-privacy-map-consent'
export const OPEN_PRIVACY_SETTINGS_EVENT = 'marina:open-privacy-settings'
export const PRIVACY_CONSENT_CHANGE_EVENT = 'marina:privacy-consent-change'

export type MapConsent = 'accepted' | 'rejected' | null

export function getMapConsent(): MapConsent {
  const consent = window.localStorage.getItem(MAP_CONSENT_KEY)
  return consent === 'accepted' || consent === 'rejected' ? consent : null
}

export function setMapConsent(consent: Exclude<MapConsent, null>) {
  window.localStorage.setItem(MAP_CONSENT_KEY, consent)
  window.dispatchEvent(new Event(PRIVACY_CONSENT_CHANGE_EVENT))
}

export function openPrivacySettings() {
  window.dispatchEvent(new Event(OPEN_PRIVACY_SETTINGS_EVENT))
}