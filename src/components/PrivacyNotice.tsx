import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function PrivacyNotice() {
  const { i18n } = useTranslation()
  const english = i18n.resolvedLanguage?.startsWith('en')

  return (
    <p className="text-xs leading-5 text-gray-500">
      {english
        ? 'We use these details only to handle your request. Read our '
        : 'Ces informations servent uniquement à traiter votre demande. Consultez notre '}
      <Link to="/confidentialite" className="font-medium text-gold-700 underline underline-offset-2 hover:text-gold-800">
        {english ? 'privacy policy' : 'politique de confidentialité'}
      </Link>.
    </p>
  )
}