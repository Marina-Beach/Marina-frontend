import { useTranslation } from 'react-i18next'
import PageHero from '@/components/PageHero'
import { openPrivacySettings } from '@/utils/privacy'

type PolicySection = { title: string; paragraphs: string[] }

const policy: Record<'fr' | 'en', { title: string; intro: string; sections: PolicySection[]; settings: string; updated: string }> = {
  fr: {
    title: 'Politique de confidentialité',
    intro: 'Cette politique explique quelles données personnelles le site Marina Beach Toamasina traite lorsque vous le consultez ou nous adressez une demande. Elle concerne notamment les visiteurs auxquels s’applique le RGPD. Le site ne dépose pas de traceur publicitaire ou de mesure d’audience identifié. La langue choisie et votre décision pour Google Maps sont conservées dans le stockage local de votre navigateur ; la carte Google Maps est facultative et bloquée par défaut.',
    updated: 'Dernière mise à jour : 16 décembre 2026',
    settings: 'Gérer mes choix de confidentialité',
    sections: [
      { title: '1. Responsable du traitement et contact', paragraphs: ['Le service est exploité sous le nom Hôtel Marina Beach Toamasina, Boulevard Ratsimilaho / Salazamay Nord, Toamasina 501, Madagascar. Pour toute question ou demande relative à vos données : reception@marinabeach.net ou +261 34 61 400 40.'] },
      { title: '2. Données traitées et finalités', paragraphs: ['Selon votre démarche, nous traitons les informations que vous saisissez : nom, adresse e-mail, téléphone facultatif, dates et détails de séjour, ou informations relatives à une demande de contact ou d’événement. Elles servent à répondre à votre message, préparer une réservation ou un devis et assurer le suivi correspondant. Les demandes sont transmises au service de traitement de l’hôtel via son API.', 'Si vous vous inscrivez à la newsletter, votre adresse e-mail est utilisée pour vous envoyer les actualités et offres demandées. L’inscription nécessite une action affirmative distincte.'] },
      { title: '3. Bases juridiques', paragraphs: ['Les demandes de réservation et de devis sont traitées pour prendre des mesures précontractuelles à votre demande et, si une réservation est conclue, pour son exécution. Les messages généraux sont traités afin de répondre à votre demande. La newsletter repose sur votre consentement, que vous pouvez retirer à tout moment en écrivant à reception@marinabeach.net. Les préférences Google Maps reposent sur votre choix, enregistré dans le stockage local de votre navigateur.'] },
      { title: '4. Destinataires et services tiers', paragraphs: ['Les données des formulaires sont accessibles aux personnes autorisées de l’hôtel et aux prestataires techniques nécessaires à l’hébergement et au traitement des demandes. Le site n’effectue pas de requête à Google Fonts. Si vous autorisez Google Maps, son contenu est chargé depuis Google et Google peut recevoir des données techniques, dont votre adresse IP ; consultez la politique de confidentialité de Google pour ses propres traitements. Les liens vers les réseaux sociaux ne chargent pas leurs contenus avant que vous cliquiez dessus.'] },
      { title: '5. Durée de conservation', paragraphs: ['Les demandes sont conservées le temps nécessaire pour y répondre et en assurer le suivi. Les données liées à une réservation peuvent être conservées plus longtemps lorsque des obligations légales ou la défense de droits l’exigent. Les données de newsletter sont conservées jusqu’au retrait de votre inscription. Les durées précises et les règles d’archivage doivent être confirmées avec l’hôtel selon ses obligations locales.'] },
      { title: '6. Transferts hors de l’Espace économique européen', paragraphs: ['L’hôtel est situé à Madagascar et les demandes sont traitées par ses systèmes et prestataires. Google peut traiter les données de la carte depuis des pays hors de l’Espace économique européen. Les garanties de transfert applicables dépendent des prestataires effectivement utilisés ; vous pouvez nous contacter pour obtenir des précisions.'] },
      { title: '7. Vos droits', paragraphs: ['Lorsque le RGPD s’applique, vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, la limitation du traitement, vous opposer à certains traitements, demander la portabilité lorsque celle-ci est applicable et retirer un consentement. Adressez votre demande à reception@marinabeach.net. Vous pouvez également introduire une réclamation auprès de l’autorité de contrôle compétente dans votre pays de résidence.'] },
      { title: '8. Sécurité et mises à jour', paragraphs: ['Des mesures techniques et organisationnelles adaptées doivent protéger les données contre l’accès non autorisé, la perte ou la divulgation. Cette politique peut évoluer pour refléter les changements du site ou des règles applicables ; sa date de mise à jour figure en haut de page.'] },
    ],
  },
  en: {
    title: 'Privacy policy',
    intro: 'This policy explains how the Marina Beach Toamasina website processes personal data when you browse it or send us a request. It is intended in particular for visitors covered by the GDPR. The site does not use any identified advertising or audience-measurement tracker. Your language choice and Google Maps decision are stored in your browser’s local storage; the Google Maps embed is optional and blocked by default.',
    updated: 'Last updated: 16 December 2026',
    settings: 'Manage my privacy choices',
    sections: [
      { title: '1. Data controller and contact', paragraphs: ['The service is operated as Hôtel Marina Beach Toamasina, Boulevard Ratsimilaho / Salazamay Nord, Toamasina 501, Madagascar. For questions or requests about your data: reception@marinabeach.net or +261 34 61 400 40.'] },
      { title: '2. Data and purposes', paragraphs: ['Depending on your request, we process information you provide: name, email address, optional phone number, stay dates and details, or information about a contact or event inquiry. We use it to reply, prepare a booking or quotation, and follow up. Form submissions are sent to the hotel’s request-processing service through its API.', 'If you subscribe to the newsletter, your email address is used to send the news and offers you requested. Subscription requires a separate affirmative action.'] },
      { title: '3. Legal bases', paragraphs: ['Booking and quotation requests are processed to take steps at your request before entering into a contract and, if a booking is made, to perform it. General messages are processed to respond to your request. The newsletter is based on your consent, which you may withdraw at any time by contacting reception@marinabeach.net. Google Maps preferences are based on your choice, stored in your browser’s local storage.'] },
      { title: '4. Recipients and third-party services', paragraphs: ['Form data is available to authorised hotel staff and technical providers needed to host the site and process requests. The site does not make requests to Google Fonts. If you allow Google Maps, its content is loaded from Google and Google may receive technical data, including your IP address; consult Google’s privacy policy for its own processing. Social-media links do not load their content unless you click them.'] },
      { title: '5. Retention', paragraphs: ['Inquiries are kept for as long as needed to respond and follow up. Booking data may be retained longer where required by law or to establish, exercise or defend legal claims. Newsletter data is kept until you unsubscribe. The hotel must confirm the specific retention periods and archiving rules that apply to its local obligations.'] },
      { title: '6. Transfers outside the European Economic Area', paragraphs: ['The hotel is based in Madagascar and requests are handled by its systems and providers. Google may process map data in countries outside the European Economic Area. Applicable transfer safeguards depend on the providers actually used; contact us for details.'] },
      { title: '7. Your rights', paragraphs: ['Where the GDPR applies, you may request access, rectification or erasure, restriction of processing, object to certain processing, request portability where applicable, and withdraw consent. Send requests to reception@marinabeach.net. You may also lodge a complaint with the supervisory authority in your country of residence.'] },
      { title: '8. Security and updates', paragraphs: ['Appropriate technical and organisational measures should protect data against unauthorised access, loss or disclosure. This policy may change to reflect updates to the site or applicable rules; the revision date appears above.'] },
    ],
  },
}

export default function PrivacyPolicy() {
  const { i18n } = useTranslation()
  const content = policy[i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr']

  return (
    <>
      <PageHero image="/images/Photo-Gallerie-1-1200.jpg" title={content.title} subtitle="Marina Beach Toamasina" />
      <article className="container-luxe max-w-4xl py-14 md:py-20">
        <p className="mb-3 text-xs uppercase tracking-widest text-gray-500">{content.updated}</p>
        <p className="mb-8 text-base leading-7 text-gray-700">{content.intro}</p>
        <button type="button" onClick={openPrivacySettings} className="mb-10 rounded bg-charcoal px-5 py-3 text-sm font-medium text-white hover:bg-charcoal/90">
          {content.settings}
        </button>
        <div className="space-y-8">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 font-sans text-xl font-semibold text-charcoal">{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mb-3 text-sm leading-7 text-gray-700">{paragraph}</p>)}
            </section>
          ))}
        </div>
      </article>
    </>
  )
}