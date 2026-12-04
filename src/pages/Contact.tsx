import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimatedSection from '@/components/AnimatedSection'
import SectionHeading from '@/components/SectionHeading'
import ContactForm from '@/components/ContactForm'
import GoogleMap from '@/components/GoogleMap'
import BookingBar from '@/components/BookingBar'
import BookingReservationForm from '@/components/BookingReservationForm'
import { BookingProvider } from '@/hooks/useBooking'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <>
      <PageHero
        image="/images/Photo-Gallerie-4-1200.jpg"
        title={t('contact.heroTitle')}
        subtitle={t('contact.heroSubtitle')}
        expanded
      />

      {/* Booking section */}
      <section id="booking" className="container-luxe relative z-20 -mt-10 scroll-mt-24">
        <AnimatedSection>
          <BookingProvider>
            <div className="overflow-hidden rounded-2xl border-t-4 border-gold-500 bg-white p-6 shadow-soft-lg md:p-9">
              <div className="mb-7">
                <h2 className="font-sans text-2xl font-medium text-charcoal">{t('booking.title')}</h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">{t('booking.subtitle')}</p>
              </div>
              <BookingBar floating={false} />
              <BookingReservationForm />
            </div>
          </BookingProvider>
        </AnimatedSection>
      </section>

      {/* Contact form + info */}
      <AnimatedSection className="bg-cream py-16 md:py-24">
        <div className="container-luxe grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
          <div className="rounded-2xl bg-white p-6 shadow-card md:p-9 lg:col-span-2">
            <SectionHeading center={false} title={t('contact.formTitle')} text={t('contact.formText')} />
            <div className="mt-9">
              <ContactForm />
            </div>
          </div>

          <div className="rounded-2xl bg-charcoal p-7 text-white md:p-9">
            <h3 className="mb-7 font-sans text-2xl font-medium">{t('contact.infoTitle')}</h3>
            <div className="space-y-7 text-sm">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <MapPin size={18} className="text-gold-400" />
                </span>
                <div className="pt-1">
                  <div className="mb-1 font-medium text-white">{t('contact.addressLabel')}</div>
                  <div className="leading-6 text-white/70">{t('contact.address')}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Phone size={18} className="text-gold-400" />
                </span>
                <div className="pt-1">
                  <div className="mb-1 font-medium text-white">{t('contact.phoneInfoLabel')}</div>
                  <a href="tel:+261344904040" className="block text-white/70 transition-colors hover:text-gold-300">+261 34 49 040 40</a>
                  <a href="tel:+261204449040" className="mt-1 block text-white/70 transition-colors hover:text-gold-300">+261 20 44 490 40</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Mail size={18} className="text-gold-400" />
                </span>
                <div className="min-w-0 pt-1">
                  <div className="mb-1 font-medium text-white">{t('contact.emailInfoLabel')}</div>
                  <a href="mailto:marinabeach.resa@moov.mg" className="break-all text-white/70 transition-colors hover:text-gold-300">
                    marinabeach.resa@moov.mg
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-white/15 pt-7">
              <h3 className="mb-4 font-sans text-lg font-medium">{t('contact.socialTitle')}</h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/hotelmarinabeachtoamasina"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold-400 transition-colors hover:bg-gold-500 hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://www.instagram.com/hotelmarinabeach_toamasina/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold-400 transition-colors hover:bg-gold-500 hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Map */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading title={t('contact.mapTitle')} />
          <div className="mt-10 overflow-hidden rounded-2xl shadow-card">
            <GoogleMap className="rounded-2xl" />
          </div>
        </div>
      </section>
    </>
  )
}
